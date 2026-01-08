--
-- PostgreSQL database dump
--

-- Dumped from database version 12.4
-- Dumped by pg_dump version 12.4

-- Started on 2021-01-31 14:18:13

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

--
-- TOC entry 263 (class 1255 OID 181894)
-- Name: bill_upsertdelete(json, integer, character varying); Type: FUNCTION; Schema: public; Owner: postgres
--

CREATE FUNCTION public.bill_upsertdelete(varbill json, changedbyuserid integer, operation character varying) RETURNS TABLE(billguid character varying)
    LANGUAGE plpgsql
    AS $$
DECLARE
	

		varbilldetails json;
		varcustomercategoryid integer;
		varproductid integer;
		varproductdetailid integer;
		varcustomercategoryguid uuid;
		varcustomerid integer;
		varcustomerguid uuid;
		varpaymentmethodguid uuid;
		varpaymentmethodid integer;
		billdetailrow record;
		varbillid integer;

	BEGIN
	DROP TABLE IF EXISTS billtemp;
	raise notice 'outpur from space ';
	CREATE TEMP TABLE billtemp(
		billid uuid,
		customerid uuid,
		customercategoryid uuid,
		paymentmethodid uuid,
		paymentid text,
		subtotal float,
		totalamount float,
		discountpercentage float,
		discountedamount float,
		billdetails json
	);
	INSERT INTO billtemp(billid, customerid, customercategoryid, paymentmethodid, paymentid, subtotal, totalamount, discountpercentage, discountedamount,  billdetails)
		SELECT x."billid", x."customerid", x."customercategoryid", x."paymentmethodid", x."paymentid",x."subtotal",x."totalamount",x."discountpercentage",x."discountedamount",x."billdetails" FROM  json_to_recordset(varbill) 
		AS x( billid uuid, customerid uuid, customercategoryid uuid, paymentmethodid uuid, paymentid text, subtotal float, totalamount float, discountpercentage float, discountedamount float, billdetails json);
		--select array_agg(to_json(t)) into varbilldetails  from (select orders from billtemp)t;
		
		select billdetails, customerid, customercategoryid, paymentmethodid into varbilldetails, varcustomerguid, varcustomercategoryguid, varpaymentmethodguid  from billtemp;
		select customerid into varcustomerid from customer where guid= varcustomerguid;
		select paymentmethodid into varpaymentmethodid  from paymentmethod where guid = varpaymentmethodguid;
		select customercategoryid into varcustomercategoryid from customercategory where guid = varcustomercategoryguid;

		
		DROP TABLE IF EXISTS billdetailstemp;
		CREATE TEMP TABLE billdetailstemp(
			billdetailid uuid,
			stockid uuid,
			productdetail text,
			quantity integer,
			unitprice float
			
		);
		INSERT INTO billdetailstemp(billdetailid, stockid, productdetail, quantity, unitprice)
		SELECT x."billdetailid",x."stockid", x."productdetail", x."quantity" , x."unitprice" FROM  json_to_recordset(varbilldetails) 
		AS x( billdetailid uuid, stockid uuid, productdetail text, quantity integer, unitprice float);

	
		IF(lower(operation)= 'insert') THEN
				
					INSERT INTO bill(customerid, customercategoryid, paymentmethodid, paymentid, subtotal, totalamount,  discountamount,  datecreated)
						select varcustomerid::integer, varcustomercategoryid::integer, varpaymentmethodid::integer , b.paymentid, b.subtotal, b.totalamount, b.discountedamount , now() from billtemp b
						RETURNING billid into varbillid;
			FOR billdetailrow IN
				SELECT * FROM billdetailstemp
				LOOP
					select productid, productdetailid into varproductid, varproductdetailid from stock where guid= (billdetailrow.stockid)::uuid;
					update stock set quantity= quantity-billdetailrow.quantity, soldquantity= coalesce(soldquantity::integer,0)::integer + billdetailrow.quantity  where guid=(billdetailrow.stockid)::uuid;
					INSERT INTO billdetail(billid, productid, productdetailid, quantity, sellingprice, datecreated)
						VALUES (
							varbillid,
							varproductid,
							varproductdetailid,
							billdetailrow.quantity,
							billdetailrow.unitprice,
							now()
						);
				END LOOP;
				
		END IF;
		
		

		
	RETURN QUERY SELECT CAST(guid AS VARCHAR(100)) FROM bill b WHERE b.billid = varbillid;

	
	END;
$$;


ALTER FUNCTION public.bill_upsertdelete(varbill json, changedbyuserid integer, operation character varying) OWNER TO postgres;

--
-- TOC entry 261 (class 1255 OID 83659)
-- Name: product_upsertdelete(json, integer, character varying); Type: FUNCTION; Schema: public; Owner: postgres
--

CREATE FUNCTION public.product_upsertdelete(varproduct json, changedbyuserid integer, operation character varying) RETURNS TABLE(productguid character varying)
    LANGUAGE plpgsql
    AS $$
DECLARE
		varproductid integer;
		varcategoryid integer;
		productrow record;
		varproductguid uuid;
		varcategoryguid uuid;
	BEGIN
	DROP TABLE IF EXISTS productstemp;
	CREATE TEMP TABLE productstemp(
		productid uuid,
		categoryname text,
		description text,
		productname text,
		brand text,
		productdetail text,
		barcode text,
		color text,
		size text,
		unit text,
		quantity text
	);

	INSERT INTO productstemp( productid, categoryname, description, productname, brand, productdetail, barcode, color, size, unit, quantity)
		SELECT x."productid", x."categoryname", x."description", x."productname", x."brand", x."productdetail", x."barcode", x."color", x."size", x."unit", x."quantity" FROM  json_to_recordset(varproduct) 
		AS x(productid uuid, categoryname text, description text, productname text, brand text,productdetail text, barcode text, color text, size text, unit text, quantity text);
	IF(lower(operation)= 'insert') THEN
		FOR productrow IN
					SELECT * FROM productstemp
				LOOP
				
				select categoryid into varcategoryid from category where categoryname = productrow.categoryname and datedeleted is null;
				
				if(coalesce(varcategoryid::varchar(50),'')='') then
					insert into category(categoryname, description, datecreated )
					values(
						productrow.categoryname, 
						productrow.description, 
						now()
					)
					RETURNING categoryid, guid::varchar(50) into varcategoryid, varcategoryguid;
				end if;
				
				select productid into varproductid from products where productname = productrow.productname and datedeleted is null;
				
				if(coalesce(varproductid::varchar(50),'')='') then
					insert into products (productname, categoryid, brand, datecreated )
					values(
						productrow.productname, 
						varcategoryid,
						productrow.brand,
						now()
					)
					RETURNING productid, guid::varchar(50) into varproductid, varproductguid;
				end if;
					
					INSERT INTO productdetail( productid, productdetail, barcode, color, size, unit, quantity, datecreated)
							VALUES ( 
							varproductid,
							productrow.productdetail, 
							productrow.barcode, 
							productrow.color, 
							productrow.size, 
							productrow.unit, 
							productrow.quantity::float,
							now()
							);
						
				
		END LOOP;
	END IF;					
				RETURN QUERY SELECT CAST(guid AS VARCHAR(100)) FROM appusers s limit 1;
	
	END;
$$;


ALTER FUNCTION public.product_upsertdelete(varproduct json, changedbyuserid integer, operation character varying) OWNER TO postgres;

--
-- TOC entry 264 (class 1255 OID 108171)
-- Name: productentry_upsertdelete(json, integer, character varying); Type: FUNCTION; Schema: public; Owner: postgres
--

CREATE FUNCTION public.productentry_upsertdelete(varstock json, changedbyuserid integer, operation character varying) RETURNS TABLE(varproductentryguid character varying)
    LANGUAGE plpgsql
    AS $$
DECLARE
		varproductentryid integer;
		varsupplierid integer;
		varproductid integer;
		varproductdetailid integer;
		varquantity integer;
		vardeductquantity integer;
		varstockid integer;
		stockinrow record;
		varsellingprice float;
		varproductentryguid uuid;
		varsupplierguid uuid;
		varproductguid uuid;
		varproductdetailidguid uuid;
		varstockguid uuid;
	BEGIN
	DROP TABLE IF EXISTS stockintemp;
	CREATE TEMP TABLE stockintemp(
		productentryid uuid,
		supplierid uuid,
		productid uuid,
		productdetailid uuid,
		quantity integer,
		unit text,
		sellingprice float,
		marketprice float,
		batchnumber text,
		manufacturedate date,
		expiredate date,
		costamount float,
		discountamount float,
		totalamount float,
		paidamount float,
		dueamount float
	);

	INSERT INTO stockintemp( productentryid, supplierid, productid, productdetailid, quantity, unit, sellingprice, marketprice,  batchnumber, manufacturedate, expiredate, costamount, discountamount, totalamount, paidamount, dueamount)
		SELECT x."productentryid", x."supplierid", x."productid", x."productdetailid", x."quantity", x."unit", x."sellingprice", x."marketprice", x."batchnumber",  x."manufacturedate", x."expiredate", x."costamount", x."discountamount", x."totalamount", x."paidamount", x."dueamount" FROM  json_to_recordset(varstock) 
		AS x(productentryid uuid, supplierid uuid, productid uuid, productdetailid uuid, quantity integer, unit text, sellingprice float, marketprice float,  batchnumber text, manufacturedate date,expiredate date, costamount float, discountamount float, totalamount float, paidamount float, dueamount float);
	IF(lower(operation)= 'insert') THEN
		FOR stockinrow IN
					SELECT * FROM stockintemp
				LOOP
				raise notice 'sellingprice,%', stockinrow.sellingprice; 
				select supplierid into varsupplierid from suppliers where guid = stockinrow.supplierid and datedeleted is null;
				select productid into varproductid from products where guid = stockinrow.productid and datedeleted is null;
				select productdetailid into varproductdetailid from productdetail where guid = stockinrow.productdetailid and datedeleted is null;
				
				select stockid, quantity+stockinrow.quantity, guid into varstockid, varquantity,varstockguid 
				from stock where productdetailid = varproductdetailid and productid = varproductid and datedeleted is null;
				
				if(coalesce(varstockid::varchar(50),'')='') then
					raise notice 'rafadf null,%,%', varquantity,coalesce(varstockid::varchar(50),''); 
					insert into stock (productid, productdetailid, quantity, unit, sellingprice, marketprice, datecreated )
					values(
						
						varproductid,
						varproductdetailid,
						stockinrow.quantity,
						stockinrow.unit,	
						stockinrow.sellingprice,
						stockinrow.marketprice,
						now()
					);
				else
					raise notice 'rafadfraghab,%,%', varquantity,coalesce(varstockid::varchar(50),''); 
					update stock 
						set productid= varproductid, 
						productdetailid = varproductdetailid, 
						quantity= varquantity, 
						unit= stockinrow.unit, 
						sellingprice= stockinrow.sellingprice,
						marketprice= stockinrow.marketprice,
						datemodified = now()
						where guid= varstockguid and datedeleted is null;
				end if;	
					
					INSERT INTO productentry( supplierid, productid, 
					productdetailid, batchnumber, quantity, unit, manufacturedate, expiredate,
					costamount, discountamount, totalamount, paidamount, dueamount, datecreated)
							VALUES ( 
							
							varsupplierid,
							varproductid,
							varproductdetailid,
							stockinrow.batchnumber,
							stockinrow.quantity,
							stockinrow.unit, 
							stockinrow.manufacturedate, 
							stockinrow.expiredate,
							stockinrow.costamount,
							stockinrow.discountamount, 
							stockinrow.totalamount,
							stockinrow.paidamount, 
							stockinrow.dueamount,
							now()
							)
							RETURNING guid::varchar(50)  INTO varproductentryguid;
						
			END LOOP;	
		
	END IF;	
	IF(lower(operation)= 'update') THEN
		FOR stockinrow IN
					SELECT * FROM stockintemp
				LOOP
				
				select supplierid into varsupplierid from suppliers where guid = stockinrow.supplierid and datedeleted is null;
				select productid into varproductid from products where guid = stockinrow.productid and datedeleted is null;
				select productdetailid into varproductdetailid from productdetail where guid = stockinrow.productdetailid and datedeleted is null;
				
				select  quantity into vardeductquantity
				from stockin where guid= stockinrow.productentryid and datedeleted is null;
				
				select s.stockid, s.quantity + stockinrow.quantity - vardeductquantity , s.guid into varstockid, varquantity, varstockguid 
				from stock s where productdetailid = varproductdetailid and productid = varproductid and datedeleted is null;
				raise notice 'rafadf vardeductquantity,%,%', vardeductquantity,varquantity; 
				
		
				
				if(coalesce(varstockid::varchar(50),'')='') then
					raise notice 'rafadf null,%,%', vardeductquantity,coalesce(varstockid::varchar(50),''); 
					insert into stock (productid, productdetailid, quantity, unit, sellingprice, marketprice, datecreated )
					values(
						
						varproductid,
						varproductdetailid,
						stockinrow.quantity,
						stockinrow.unit,	
						stockinrow.sellingprice,
						stockinrow.marketprice,
						now()
					);
				else
					raise notice 'rafadfraghabupdate,%,%', varquantity+ stockinrow.quantity - vardeductquantity,coalesce(varstockid::varchar(50),''); 
					raise notice 'rafadfraghabupdate,%,%', varquantity,coalesce(varstockid::varchar(50),''); 
					update stock 
						set productid= varproductid, 
						productdetailid = varproductdetailid, 
						quantity= varquantity, 
						unit= stockinrow.unit, 
						sellingprice= stockinrow.sellingprice,
						marketprice= stockinrow.marketprice,
						datemodified = now()
						where guid= varstockguid and datedeleted is null;
				end if;	
					
					update productentry
						set supplierid = varsupplierid, 
						productid = varproductid, 
					productdetailid = varproductdetailid, 
					batchnumber = stockinrow.batchnumber,
					quantity= stockinrow.quantity,
					unit =stockinrow.unit, 
					manufacturedate = stockinrow.manufacturedate, 
					expiredate = stockinrow.expiredate,
					costamount = stockinrow.costamount,
					discountamount = stockinrow.discountamount, 
					totalamount = stockinrow.totalamount,
					paidamount = stockinrow.paidamount, 
					dueamount= stockinrow.dueamount,
					datemodified = now()
							where guid = stockinrow.productentryid and datedeleted is null
							RETURNING guid::varchar(50)  INTO varproductentryguid;
						
			END LOOP;	
		
	END IF;	
		RETURN QUERY SELECT CAST(guid AS VARCHAR(100)) from productentry where guid=varproductentryguid;
	END;
$$;


ALTER FUNCTION public.productentry_upsertdelete(varstock json, changedbyuserid integer, operation character varying) OWNER TO postgres;

--
-- TOC entry 259 (class 1255 OID 100145)
-- Name: stock_upsertdelete(json, integer, character varying); Type: FUNCTION; Schema: public; Owner: postgres
--

CREATE FUNCTION public.stock_upsertdelete(varstock json, changedbyuserid integer, operation character varying) RETURNS TABLE(varstockinguid character varying)
    LANGUAGE plpgsql
    AS $$
DECLARE
		varstockinid integer;
		varsupplierid integer;
		varproductid integer;
		varproductdetailid integer;
		varquantity integer;
		varstockid integer;
		stockinrow record;
		varstockinguid uuid;
		varsupplierguid uuid;
		varproductguid uuid;
		varproductdetailidguid uuid;
		varstockguid uuid;
	BEGIN
	DROP TABLE IF EXISTS stockintemp;
	CREATE TEMP TABLE stockintemp(
		stockinid uuid,
		supplierid uuid,
		productid uuid,
		productdetailid uuid,
		quantity integer,
		unit text,
		batchnumber text,
		manufacturedate date,
		expiredate date,
		costamount float,
		discountamount float,
		totalamount float,
		paidamount float,
		dueamount float
	);

	INSERT INTO stockintemp( stockinid, supplierid, productid, productdetailid, quantity, unit, batchnumber, manufacturedate, expiredate, costamount, discountamount, totalamount, paidamount, dueamount)
		SELECT x."stockinid", x."supplierid", x."productid", x."productdetailid", x."quantity", x."unit", x."batchnumber",  x."manufacturedate", x."expiredate", x."costamount", x."discountamount", x."totalamount", x."paidamount", x."dueamount" FROM  json_to_recordset(varstock) 
		AS x(stockinid uuid, supplierid uuid, productid uuid, productdetailid uuid, quantity integer, unit text, batchnumber text, manufacturedate date,expiredate date, costamount float, discountamount float, totalamount float, paidamount float, dueamount float);
	IF(lower(operation)= 'insert') THEN
		FOR stockinrow IN
					SELECT * FROM stockintemp
				LOOP
				
				select supplierid into varsupplierid from suppliers where guid = stockinrow.supplierid and datedeleted is null;
				select productid into varproductid from products where guid = stockinrow.productid and datedeleted is null;
				select productdetailid into varproductdetailid from productdetail where guid = stockinrow.productdetailid and datedeleted is null;
				
				select stockid, quantity+stockinrow.quantity, guid into varstockid, varquantity,varstockguid from stock where productdetailid = varproductdetailid and productid = varproductid and datedeleted is null;
				
				if(coalesce(varstockid::varchar(50),'')='') then
					raise notice 'rafadf null,%,%', varquantity,coalesce(varstockid::varchar(50),''); 
					insert into stock (productid, productdetailid, quantity, unit, datecreated )
					values(
						
						varproductid,
						varproductdetailid,
						stockinrow.quantity,
						stockinrow.unit,	
						now()
					);
				else
					raise notice 'rafadfraghab,%,%', varquantity,coalesce(varstockid::varchar(50),''); 
					update stock 
						set productid= varproductid, 
						productdetailid = varproductdetailid, 
						quantity= varquantity, 
						unit= stockinrow.unit, 
						datemodified = now()
						where guid= varstockguid and datedeleted is null;
				end if;	
					
					INSERT INTO stockin( supplierid, productid, 
					productdetailid, batchnumber, quantity, unit, manufacturedate, expiredate,
					costamount, discountamount, totalamount, paidamount, dueamount, datecreated)
							VALUES ( 
							
							varsupplierid,
							varproductid,
							varproductdetailid,
							stockinrow.batchnumber,
							stockinrow.quantity,
							stockinrow.unit, 
							stockinrow.manufacturedate, 
							stockinrow.expiredate,
							stockinrow.costamount,
							stockinrow.discountamount, 
							stockinrow.totalamount,
							stockinrow.paidamount, 
							stockinrow.dueamount,
							now()
							)
							RETURNING guid::varchar(50)  INTO varstockinguid;
						
			END LOOP;	
		
	END IF;	

		
				RETURN QUERY SELECT CAST(guid AS VARCHAR(100)) from stockin where guid=varstockinguid;
	
	END;
$$;


ALTER FUNCTION public.stock_upsertdelete(varstock json, changedbyuserid integer, operation character varying) OWNER TO postgres;

--
-- TOC entry 262 (class 1255 OID 99982)
-- Name: stockin_upsertdelete(json, integer, character varying); Type: FUNCTION; Schema: public; Owner: postgres
--

CREATE FUNCTION public.stockin_upsertdelete(varstockin json, changedbyuserid integer, operation character varying) RETURNS TABLE(productguid character varying)
    LANGUAGE plpgsql
    AS $$
DECLARE
		varstockinid integer;
		varsupplierid integer;
		varproductid integer;
		varstockid integer;
		varquantity integer;
		varproductdetailid integer;
		varcategoryid integer;
		stockinrow record;
		varstockinguid uuid;
		varcategoryguid uuid;
		varsupplierguid uuid;
		varproductguid uuid;
		varproductdetailguid uuid;
		varstockguid uuid;
	BEGIN
	DROP TABLE IF EXISTS stockintemp;
	CREATE TEMP TABLE stockintemp(
		stockinid uuid,
		companyname text,
		productname text,
		productdetail text,
		quantity integer,
		unit text,
		batchnumber text,
		manufacturedate date,
		expiredate date,
		costamount float,
		discountamount float,
		totalamount float,
		paidamount float,
		dueamount float
	);

	INSERT INTO stockintemp( stockinid, companyname, productname, productdetail, quantity, unit, batchnumber, manufacturedate, expiredate, costamount, discountamount, totalamount, paidamount, dueamount)
		SELECT x."stockinid", x."companyname", x."productname", x."productdetail", x."quantity", x."unit", x."batchnumber",  x."manufacturedate", x."expiredate", x."costamount", x."discountamount", x."totalamount", x."paidamount", x."dueamount" FROM  json_to_recordset(varstockin) 
		AS x(stockinid uuid, companyname text, productname text, productdetail text, quantity integer, unit text, batchnumber text, manufacturedate date,expiredate date, costamount float, discountamount float, totalamount float, paidamount float, dueamount float);
	IF(lower(operation)= 'insert') THEN
		FOR stockinrow IN
					SELECT * FROM stockintemp
				LOOP
				
				select supplierid into varsupplierid from suppliers where companyname = stockinrow.companyname and datedeleted is null;
				
				if(coalesce(varsupplierid::varchar(50),'')='') then
					insert into suppliers(companyname, datecreated )
					values(
						stockinrow.companyname,
						now()
					)
					RETURNING supplierid, guid::varchar(50) into varsupplierid, varsupplierguid;
				end if;
				
				select productid into varproductid from products where productname = stockinrow.productname and datedeleted is null;
				
				if(coalesce(varproductid::varchar(50),'')='') then
					insert into products (productname, datecreated )
					values(
						stockinrow.productname, 
						now()
					)
					RETURNING productid, guid::varchar(50) into varproductid, varproductguid;
				end if;
				raise notice 'rafadf,%', stockinrow.productdetail; 
				select productdetailid into varproductdetailid from productdetail where productdetail = stockinrow.productdetail and datedeleted is null;
				
				if(coalesce(varproductdetailid::varchar(50),'')='') then
					insert into products (productname,productid,unit, datecreated )
					values(
						stockinrow.productdetail,
						varproductid,
						stockinrow.unit,	
						now()
					)
					RETURNING productdetailid, guid::varchar(50) into varproductdetailid, varproductdetailguid;
				end if;
				
				select stockid, quantity+stockinrow.quantity, guid into varstockid, varquantity,varstockguid from stock where productdetailid = varproductdetailid and productid = varproductid and datedeleted is null;
				
				if(coalesce(varstockid::varchar(50),'')='') then
					raise notice 'rafadf null,%,%', varquantity,coalesce(varstockid::varchar(50),''); 
					insert into stock (productid, productdetailid, quantity, unit, datecreated )
					values(
						
						varproductid,
						varproductdetailid,
						stockinrow.quantity,
						stockinrow.unit,	
						now()
					);
				else
					raise notice 'rafadfraghab,%,%', varquantity,coalesce(varstockid::varchar(50),''); 
					update stock 
						set productid= varproductid, 
						productdetailid = varproductdetailid, 
						quantity= varquantity, 
						unit= stockinrow.unit, 
						datemodified = now()
						where guid= varstockguid and datedeleted is null;
				end if;	
				
					
					INSERT INTO stockin( supplierid, productid, 
					productdetailid, batchnumber, quantity, unit, manufacturedate, expiredate,
					costamount, discountamount, totalamount, paidamount, dueamount, datecreated)
							VALUES ( 
							
							varsupplierid,
							varproductid,
							varproductdetailid,
							stockinrow.batchnumber,
							stockinrow.quantity,
							stockinrow.unit, 
							stockinrow.manufacturedate, 
							stockinrow.expiredate,
							stockinrow.costamount,
							stockinrow.discountamount, 
							stockinrow.totalamount,
							stockinrow.paidamount, 
							stockinrow.dueamount,
							now()
							);
						
				
		END LOOP;
	END IF;					
				RETURN QUERY SELECT CAST(guid AS VARCHAR(100)) FROM appusers s limit 1;
	
	END;
$$;


ALTER FUNCTION public.stockin_upsertdelete(varstockin json, changedbyuserid integer, operation character varying) OWNER TO postgres;

--
-- TOC entry 260 (class 1255 OID 83584)
-- Name: supplier_upsertdelete(json, integer, character varying); Type: FUNCTION; Schema: public; Owner: postgres
--

CREATE FUNCTION public.supplier_upsertdelete(varsupplier json, changedbyuserid integer, operation character varying) RETURNS TABLE(productguid character varying)
    LANGUAGE plpgsql
    AS $$
DECLARE
		varsupplierid integer;
		supplierrow record;
		varsupplierguid uuid;
	BEGIN
	DROP TABLE IF EXISTS suppliertemp;
	CREATE TEMP TABLE suppliertemp(
		supplierid uuid,
		companyname text,
		firstname text,
		lastname text,
		phone text,
		email text,
		code text,
		address text,
		city text,
		country text,
		vatno text
	);

	INSERT INTO suppliertemp( supplierid, companyname, firstname, lastname, phone, email, code, address, city, country, vatno)
		SELECT x."supplierid", x."companyname", x."firstname", x."lastname", x."phone", x."email", x."code", x."address", x."city", x."country", x."vatno" FROM  json_to_recordset(varsupplier) 
		AS x(supplierid uuid, companyname text, firstname text, lastname text, phone text,email text, code text, address text, city text, country text, vatno text);
	IF(lower(operation)= 'insert') THEN
		FOR supplierrow IN
					SELECT * FROM suppliertemp
				LOOP
				
					
					INSERT INTO suppliers(companyname, firstname, lastname, phone, email, code, address, city, country, vatno, datecreated)
							VALUES ( 
							supplierrow.companyname, 
							supplierrow.firstname, 
							supplierrow.lastname, 
							supplierrow.phone, 
							supplierrow.email, 
							supplierrow.code, 
							supplierrow.address, 
							supplierrow.city, 
							supplierrow.country, 
							supplierrow.vatno,
							now()
							);
						
				
		END LOOP;
	END IF;					
				RETURN QUERY SELECT CAST(guid AS VARCHAR(100)) FROM appusers s limit 1;
	
	END;
$$;


ALTER FUNCTION public.supplier_upsertdelete(varsupplier json, changedbyuserid integer, operation character varying) OWNER TO postgres;

--
-- TOC entry 246 (class 1255 OID 67203)
-- Name: uuid_generate_v4(); Type: FUNCTION; Schema: public; Owner: postgres
--

CREATE FUNCTION public.uuid_generate_v4() RETURNS uuid
    LANGUAGE c STRICT
    AS '$libdir/uuid-ossp', 'uuid_generate_v4';


ALTER FUNCTION public.uuid_generate_v4() OWNER TO postgres;

SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- TOC entry 223 (class 1259 OID 67209)
-- Name: appusers; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.appusers (
    userid integer NOT NULL,
    guid uuid DEFAULT public.uuid_generate_v4() NOT NULL,
    datecreated timestamp with time zone DEFAULT now() NOT NULL,
    datemodified timestamp with time zone,
    datedeleted timestamp with time zone,
    username character varying(100),
    password character varying(255),
    salt character varying(255),
    firstname character varying(100),
    middlename character varying(100),
    lastname character varying(100),
    emailaddress character varying(100),
    phonenumber character varying(100),
    mobilenumber character varying(100),
    homeaddress character varying(100),
    status bit(1),
    authenticationkey character varying(128),
    authenticationdate timestamp without time zone
);


ALTER TABLE public.appusers OWNER TO postgres;

--
-- TOC entry 222 (class 1259 OID 67207)
-- Name: appusers_userid_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.appusers_userid_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER TABLE public.appusers_userid_seq OWNER TO postgres;

--
-- TOC entry 2997 (class 0 OID 0)
-- Dependencies: 222
-- Name: appusers_userid_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.appusers_userid_seq OWNED BY public.appusers.userid;


--
-- TOC entry 239 (class 1259 OID 165527)
-- Name: bill; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.bill (
    billid integer NOT NULL,
    guid uuid DEFAULT public.uuid_generate_v4() NOT NULL,
    customercategoryid integer,
    subtotal double precision,
    discountamount double precision,
    totalamount double precision,
    paymentmethodid integer,
    customerid integer,
    paymentid text,
    datecreated timestamp with time zone DEFAULT now() NOT NULL,
    datemodified timestamp with time zone,
    datedeleted timestamp with time zone
);


ALTER TABLE public.bill OWNER TO postgres;

--
-- TOC entry 238 (class 1259 OID 165523)
-- Name: bill_billid_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.bill_billid_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER TABLE public.bill_billid_seq OWNER TO postgres;

--
-- TOC entry 2998 (class 0 OID 0)
-- Dependencies: 238
-- Name: bill_billid_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.bill_billid_seq OWNED BY public.bill.billid;


--
-- TOC entry 245 (class 1259 OID 165567)
-- Name: billdetail; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.billdetail (
    billdetailid integer NOT NULL,
    guid uuid DEFAULT public.uuid_generate_v4() NOT NULL,
    billid integer,
    productid integer,
    productdetailid integer,
    quantity integer,
    sellingprice double precision,
    datecreated timestamp with time zone DEFAULT now() NOT NULL,
    datemodified timestamp with time zone,
    datedeleted timestamp with time zone
);


ALTER TABLE public.billdetail OWNER TO postgres;

--
-- TOC entry 244 (class 1259 OID 165565)
-- Name: billdetail_billdetailid_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.billdetail_billdetailid_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER TABLE public.billdetail_billdetailid_seq OWNER TO postgres;

--
-- TOC entry 2999 (class 0 OID 0)
-- Dependencies: 244
-- Name: billdetail_billdetailid_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.billdetail_billdetailid_seq OWNED BY public.billdetail.billdetailid;


--
-- TOC entry 229 (class 1259 OID 75419)
-- Name: category; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.category (
    categoryid integer NOT NULL,
    guid uuid DEFAULT public.uuid_generate_v4() NOT NULL,
    categoryname character varying(500) NOT NULL,
    description text,
    datecreated timestamp with time zone,
    datemodified timestamp with time zone,
    datedeleted timestamp with time zone
);


ALTER TABLE public.category OWNER TO postgres;

--
-- TOC entry 228 (class 1259 OID 75417)
-- Name: category_categoryid_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.category_categoryid_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER TABLE public.category_categoryid_seq OWNER TO postgres;

--
-- TOC entry 3000 (class 0 OID 0)
-- Dependencies: 228
-- Name: category_categoryid_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.category_categoryid_seq OWNED BY public.category.categoryid;


--
-- TOC entry 243 (class 1259 OID 165554)
-- Name: customer; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.customer (
    customerid integer NOT NULL,
    guid uuid DEFAULT public.uuid_generate_v4() NOT NULL,
    customercategoryid integer,
    firstname text,
    lastname text,
    address text,
    phone text,
    email text,
    datecreated timestamp with time zone DEFAULT now() NOT NULL,
    datemodified timestamp with time zone,
    datedeleted timestamp with time zone
);


ALTER TABLE public.customer OWNER TO postgres;

--
-- TOC entry 242 (class 1259 OID 165552)
-- Name: customer_customerid_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.customer_customerid_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER TABLE public.customer_customerid_seq OWNER TO postgres;

--
-- TOC entry 3001 (class 0 OID 0)
-- Dependencies: 242
-- Name: customer_customerid_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.customer_customerid_seq OWNED BY public.customer.customerid;


--
-- TOC entry 237 (class 1259 OID 157313)
-- Name: customercategory; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.customercategory (
    customercategoryid integer NOT NULL,
    guid uuid DEFAULT public.uuid_generate_v4() NOT NULL,
    categoryname character varying(500) NOT NULL,
    description text,
    discountpercentage double precision,
    datecreated timestamp with time zone,
    datemodified timestamp with time zone,
    datedeleted timestamp with time zone
);


ALTER TABLE public.customercategory OWNER TO postgres;

--
-- TOC entry 236 (class 1259 OID 157311)
-- Name: customercategory_customercategoryid_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.customercategory_customercategoryid_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER TABLE public.customercategory_customercategoryid_seq OWNER TO postgres;

--
-- TOC entry 3002 (class 0 OID 0)
-- Dependencies: 236
-- Name: customercategory_customercategoryid_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.customercategory_customercategoryid_seq OWNED BY public.customercategory.customercategoryid;


--
-- TOC entry 241 (class 1259 OID 165541)
-- Name: paymentmethod; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.paymentmethod (
    paymentmethodid integer NOT NULL,
    guid uuid DEFAULT public.uuid_generate_v4() NOT NULL,
    paymentmethod text,
    paymentid text,
    datecreated timestamp with time zone DEFAULT now() NOT NULL,
    datemodified timestamp with time zone,
    datedeleted timestamp with time zone
);


ALTER TABLE public.paymentmethod OWNER TO postgres;

--
-- TOC entry 240 (class 1259 OID 165539)
-- Name: paymentmethod_paymentmethodid_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.paymentmethod_paymentmethodid_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER TABLE public.paymentmethod_paymentmethodid_seq OWNER TO postgres;

--
-- TOC entry 3003 (class 0 OID 0)
-- Dependencies: 240
-- Name: paymentmethod_paymentmethodid_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.paymentmethod_paymentmethodid_seq OWNED BY public.paymentmethod.paymentmethodid;


--
-- TOC entry 227 (class 1259 OID 75407)
-- Name: productdetail; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.productdetail (
    productdetailid integer NOT NULL,
    guid uuid DEFAULT public.uuid_generate_v4() NOT NULL,
    productid integer,
    barcode text,
    color text,
    size text,
    unit text,
    quantity double precision,
    datecreated timestamp with time zone,
    datemodified timestamp with time zone,
    datedeleted timestamp with time zone,
    productdetail text,
    batchnumber text
);


ALTER TABLE public.productdetail OWNER TO postgres;

--
-- TOC entry 226 (class 1259 OID 75405)
-- Name: productdetail_productdetailid_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.productdetail_productdetailid_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER TABLE public.productdetail_productdetailid_seq OWNER TO postgres;

--
-- TOC entry 3004 (class 0 OID 0)
-- Dependencies: 226
-- Name: productdetail_productdetailid_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.productdetail_productdetailid_seq OWNED BY public.productdetail.productdetailid;


--
-- TOC entry 233 (class 1259 OID 99971)
-- Name: productentry; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.productentry (
    productentryid integer NOT NULL,
    guid uuid DEFAULT public.uuid_generate_v4() NOT NULL,
    supplierid integer,
    batchnumber text,
    productid integer,
    productdetailid integer,
    quantity integer,
    unit text,
    manufacturedate timestamp with time zone,
    expiredate timestamp with time zone,
    costamount double precision,
    discountamount double precision,
    totalamount double precision,
    paidamount double precision,
    dueamount double precision,
    datecreated timestamp with time zone,
    datemodified timestamp with time zone,
    datedeleted timestamp with time zone
);


ALTER TABLE public.productentry OWNER TO postgres;

--
-- TOC entry 225 (class 1259 OID 75393)
-- Name: products; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.products (
    productid integer NOT NULL,
    guid uuid DEFAULT public.uuid_generate_v4() NOT NULL,
    productname character varying(500) NOT NULL,
    categoryid integer,
    brand text,
    datecreated timestamp with time zone,
    datemodified timestamp with time zone,
    datedeleted timestamp with time zone
);


ALTER TABLE public.products OWNER TO postgres;

--
-- TOC entry 224 (class 1259 OID 75391)
-- Name: products_productid_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.products_productid_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER TABLE public.products_productid_seq OWNER TO postgres;

--
-- TOC entry 3005 (class 0 OID 0)
-- Dependencies: 224
-- Name: products_productid_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.products_productid_seq OWNED BY public.products.productid;


--
-- TOC entry 235 (class 1259 OID 100240)
-- Name: stock; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.stock (
    stockid integer NOT NULL,
    guid uuid DEFAULT public.uuid_generate_v4() NOT NULL,
    productid integer,
    productdetailid integer,
    quantity integer,
    unit text,
    datecreated timestamp with time zone,
    datemodified timestamp with time zone,
    datedeleted timestamp with time zone,
    sellingprice double precision,
    marketprice double precision,
    soldquantity integer
);


ALTER TABLE public.stock OWNER TO postgres;

--
-- TOC entry 234 (class 1259 OID 100238)
-- Name: stock_stockid_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.stock_stockid_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER TABLE public.stock_stockid_seq OWNER TO postgres;

--
-- TOC entry 3006 (class 0 OID 0)
-- Dependencies: 234
-- Name: stock_stockid_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.stock_stockid_seq OWNED BY public.stock.stockid;


--
-- TOC entry 232 (class 1259 OID 99969)
-- Name: stockin_stockinid_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.stockin_stockinid_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER TABLE public.stockin_stockinid_seq OWNER TO postgres;

--
-- TOC entry 3007 (class 0 OID 0)
-- Dependencies: 232
-- Name: stockin_stockinid_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.stockin_stockinid_seq OWNED BY public.productentry.productentryid;


--
-- TOC entry 231 (class 1259 OID 75431)
-- Name: suppliers; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.suppliers (
    supplierid integer NOT NULL,
    guid uuid DEFAULT public.uuid_generate_v4() NOT NULL,
    companyname character varying(500) NOT NULL,
    firstname text,
    lastname text,
    phone text,
    email text,
    code text,
    address text,
    city text,
    country text,
    state integer,
    vatno text,
    datecreated timestamp with time zone,
    datemodified timestamp with time zone,
    datedeleted timestamp with time zone
);


ALTER TABLE public.suppliers OWNER TO postgres;

--
-- TOC entry 230 (class 1259 OID 75429)
-- Name: suppliers_supplierid_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.suppliers_supplierid_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER TABLE public.suppliers_supplierid_seq OWNER TO postgres;

--
-- TOC entry 3008 (class 0 OID 0)
-- Dependencies: 230
-- Name: suppliers_supplierid_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.suppliers_supplierid_seq OWNED BY public.suppliers.supplierid;


--
-- TOC entry 2791 (class 2604 OID 67212)
-- Name: appusers userid; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.appusers ALTER COLUMN userid SET DEFAULT nextval('public.appusers_userid_seq'::regclass);


--
-- TOC entry 2808 (class 2604 OID 165530)
-- Name: bill billid; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.bill ALTER COLUMN billid SET DEFAULT nextval('public.bill_billid_seq'::regclass);


--
-- TOC entry 2817 (class 2604 OID 165570)
-- Name: billdetail billdetailid; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.billdetail ALTER COLUMN billdetailid SET DEFAULT nextval('public.billdetail_billdetailid_seq'::regclass);


--
-- TOC entry 2798 (class 2604 OID 75422)
-- Name: category categoryid; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.category ALTER COLUMN categoryid SET DEFAULT nextval('public.category_categoryid_seq'::regclass);


--
-- TOC entry 2814 (class 2604 OID 165557)
-- Name: customer customerid; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.customer ALTER COLUMN customerid SET DEFAULT nextval('public.customer_customerid_seq'::regclass);


--
-- TOC entry 2806 (class 2604 OID 157316)
-- Name: customercategory customercategoryid; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.customercategory ALTER COLUMN customercategoryid SET DEFAULT nextval('public.customercategory_customercategoryid_seq'::regclass);


--
-- TOC entry 2811 (class 2604 OID 165544)
-- Name: paymentmethod paymentmethodid; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.paymentmethod ALTER COLUMN paymentmethodid SET DEFAULT nextval('public.paymentmethod_paymentmethodid_seq'::regclass);


--
-- TOC entry 2796 (class 2604 OID 75410)
-- Name: productdetail productdetailid; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.productdetail ALTER COLUMN productdetailid SET DEFAULT nextval('public.productdetail_productdetailid_seq'::regclass);


--
-- TOC entry 2802 (class 2604 OID 99974)
-- Name: productentry productentryid; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.productentry ALTER COLUMN productentryid SET DEFAULT nextval('public.stockin_stockinid_seq'::regclass);


--
-- TOC entry 2794 (class 2604 OID 75396)
-- Name: products productid; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.products ALTER COLUMN productid SET DEFAULT nextval('public.products_productid_seq'::regclass);


--
-- TOC entry 2804 (class 2604 OID 100243)
-- Name: stock stockid; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.stock ALTER COLUMN stockid SET DEFAULT nextval('public.stock_stockid_seq'::regclass);


--
-- TOC entry 2800 (class 2604 OID 75434)
-- Name: suppliers supplierid; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.suppliers ALTER COLUMN supplierid SET DEFAULT nextval('public.suppliers_supplierid_seq'::regclass);


--
-- TOC entry 2969 (class 0 OID 67209)
-- Dependencies: 223
-- Data for Name: appusers; Type: TABLE DATA; Schema: public; Owner: postgres
--

INSERT INTO public.appusers (userid, guid, datecreated, datemodified, datedeleted, username, password, salt, firstname, middlename, lastname, emailaddress, phonenumber, mobilenumber, homeaddress, status, authenticationkey, authenticationdate) VALUES (3, 'a1802461-5179-4152-9945-cd220a3fe480', '2020-12-12 22:24:38+05:45', '2020-12-12 22:24:37+05:45', NULL, 'shress', 'fdb7d9fb9bca5c835e2b961e7a56ef5242cf40b1', 'GTe165zGS7PbErT$iDWwDnBzN', 'shreeyam', NULL, 'shrestha', 'shreeyam@gmail.com', '015580110', '9843323571', 'dhapasi, kathmandu', NULL, '6f6d4356-a396-4246-bb15-d0b236b250f9', NULL);
INSERT INTO public.appusers (userid, guid, datecreated, datemodified, datedeleted, username, password, salt, firstname, middlename, lastname, emailaddress, phonenumber, mobilenumber, homeaddress, status, authenticationkey, authenticationdate) VALUES (2, 'dc59f507-5882-4e98-86cd-8f300997ec88', '2020-12-11 14:28:52+05:45', '2020-12-11 14:28:46+05:45', NULL, 'shreeyam', 'fdb7d9fb9bca5c835e2b961e7a56ef5242cf40b1', 'GTe165zGS7PbErT$iDWwDnBzN', 'shreeyam', NULL, 'shrestha', 'shreeyam@gmail.com', '015580110', '9843323571', 'dhapasi, kathmandu', NULL, '7cf33d75-c1b5-4a03-97ec-3a80af60cf7a', '2021-01-31 07:52:59.20393');


--
-- TOC entry 2985 (class 0 OID 165527)
-- Dependencies: 239
-- Data for Name: bill; Type: TABLE DATA; Schema: public; Owner: postgres
--

INSERT INTO public.bill (billid, guid, customercategoryid, subtotal, discountamount, totalamount, paymentmethodid, customerid, paymentid, datecreated, datemodified, datedeleted) VALUES (15, 'b5ded5de-d930-4d1f-90f7-f3eb3be5d1f7', 1, 1500, 150, 1350, 1, 2, NULL, '2021-01-26 22:58:53.859497+05:45', NULL, NULL);
INSERT INTO public.bill (billid, guid, customercategoryid, subtotal, discountamount, totalamount, paymentmethodid, customerid, paymentid, datecreated, datemodified, datedeleted) VALUES (16, 'ba723a98-6770-4858-a285-eee1b0e1a477', 10, 2100, 210, 1890, 3, 1, NULL, '2021-01-26 23:36:49.013809+05:45', NULL, NULL);
INSERT INTO public.bill (billid, guid, customercategoryid, subtotal, discountamount, totalamount, paymentmethodid, customerid, paymentid, datecreated, datemodified, datedeleted) VALUES (17, 'a91d38a1-41c4-4f40-b09f-56aa64aad29b', 1, 235, 23.5, 212, 2, 1, NULL, '2021-01-27 18:50:02.376981+05:45', NULL, NULL);
INSERT INTO public.bill (billid, guid, customercategoryid, subtotal, discountamount, totalamount, paymentmethodid, customerid, paymentid, datecreated, datemodified, datedeleted) VALUES (18, '2bf288dd-c06c-47e8-acf3-63814ebc2b9a', 1, 276000, 27600, 248400, 2, 1, '433322324', '2021-01-27 19:06:55.538276+05:45', NULL, NULL);
INSERT INTO public.bill (billid, guid, customercategoryid, subtotal, discountamount, totalamount, paymentmethodid, customerid, paymentid, datecreated, datemodified, datedeleted) VALUES (19, '71f944bf-105d-4d7e-a6b2-221b118b33f1', 1, 10800, 1080, 9720, 1, 2, '', '2021-01-30 12:28:01.992927+05:45', NULL, NULL);
INSERT INTO public.bill (billid, guid, customercategoryid, subtotal, discountamount, totalamount, paymentmethodid, customerid, paymentid, datecreated, datemodified, datedeleted) VALUES (20, '7d9d1091-6a7e-4cbc-b11b-70031f4eae3c', 1, 10800, 1080, 9720, 1, 2, '56', '2021-01-30 12:28:02.007859+05:45', NULL, NULL);
INSERT INTO public.bill (billid, guid, customercategoryid, subtotal, discountamount, totalamount, paymentmethodid, customerid, paymentid, datecreated, datemodified, datedeleted) VALUES (52, '4309a001-a9df-42d3-916f-33d359487486', 1, 272, 27.2, 245, 1, 3, '', '2021-01-30 17:10:57.307643+05:45', NULL, NULL);


--
-- TOC entry 2991 (class 0 OID 165567)
-- Dependencies: 245
-- Data for Name: billdetail; Type: TABLE DATA; Schema: public; Owner: postgres
--

INSERT INTO public.billdetail (billdetailid, guid, billid, productid, productdetailid, quantity, sellingprice, datecreated, datemodified, datedeleted) VALUES (27, '95b99b56-8dc2-46e6-90d3-f2985cfdc9c8', 15, 20, 46, 12, 120, '2021-01-26 22:58:53.859497+05:45', NULL, NULL);
INSERT INTO public.billdetail (billdetailid, guid, billid, productid, productdetailid, quantity, sellingprice, datecreated, datemodified, datedeleted) VALUES (28, 'b0fd6d52-43a9-4b62-adcd-232db7dccd38', 15, 65, 69, 12, 5, '2021-01-26 22:58:53.859497+05:45', NULL, NULL);
INSERT INTO public.billdetail (billdetailid, guid, billid, productid, productdetailid, quantity, sellingprice, datecreated, datemodified, datedeleted) VALUES (29, '14c65749-b9f5-4412-ab9a-c656d159373d', 16, 23, 58, 12, 5, '2021-01-26 23:36:49.013809+05:45', NULL, NULL);
INSERT INTO public.billdetail (billdetailid, guid, billid, productid, productdetailid, quantity, sellingprice, datecreated, datemodified, datedeleted) VALUES (30, '7ce47f0c-1b19-4538-b833-cf88094bb4de', 16, 20, 46, 17, 120, '2021-01-26 23:36:49.013809+05:45', NULL, NULL);
INSERT INTO public.billdetail (billdetailid, guid, billid, productid, productdetailid, quantity, sellingprice, datecreated, datemodified, datedeleted) VALUES (31, '7be0c741-dab5-428e-98d7-c56f9ac1be1a', 17, 23, 58, 12, 5, '2021-01-27 18:50:02.376981+05:45', NULL, NULL);
INSERT INTO public.billdetail (billdetailid, guid, billid, productid, productdetailid, quantity, sellingprice, datecreated, datemodified, datedeleted) VALUES (32, '999a087e-209d-4ca3-bcfb-3d1633a1d0a6', 17, 65, 69, 11, 5, '2021-01-27 18:50:02.376981+05:45', NULL, NULL);
INSERT INTO public.billdetail (billdetailid, guid, billid, productid, productdetailid, quantity, sellingprice, datecreated, datemodified, datedeleted) VALUES (33, '7bb11d3c-f69c-4a45-b731-ba5c0b646fb0', 17, 20, 46, 1, 120, '2021-01-27 18:50:02.376981+05:45', NULL, NULL);
INSERT INTO public.billdetail (billdetailid, guid, billid, productid, productdetailid, quantity, sellingprice, datecreated, datemodified, datedeleted) VALUES (34, 'e98b448f-52b9-4057-964b-70d36c2c3432', 18, 20, 44, 23, 12000, '2021-01-27 19:06:55.538276+05:45', NULL, NULL);
INSERT INTO public.billdetail (billdetailid, guid, billid, productid, productdetailid, quantity, sellingprice, datecreated, datemodified, datedeleted) VALUES (35, '7fe8b3dc-75b3-4764-a3d3-381e52b0bf7a', 19, 20, 46, 90, 120, '2021-01-30 12:28:01.992927+05:45', NULL, NULL);
INSERT INTO public.billdetail (billdetailid, guid, billid, productid, productdetailid, quantity, sellingprice, datecreated, datemodified, datedeleted) VALUES (36, 'fcb9fe44-39e3-4456-b8fd-ecfe4302d4a1', 20, 20, 46, 90, 120, '2021-01-30 12:28:02.007859+05:45', NULL, NULL);
INSERT INTO public.billdetail (billdetailid, guid, billid, productid, productdetailid, quantity, sellingprice, datecreated, datemodified, datedeleted) VALUES (68, 'f5597494-5217-40c9-93fe-0b1755eaa974', 52, 23, 58, 23, 4, '2021-01-30 17:10:57.307643+05:45', NULL, NULL);
INSERT INTO public.billdetail (billdetailid, guid, billid, productid, productdetailid, quantity, sellingprice, datecreated, datemodified, datedeleted) VALUES (69, '12c6c83e-5e6b-4558-9b69-ccbc202eee95', 52, 65, 69, 12, 15, '2021-01-30 17:10:57.307643+05:45', NULL, NULL);


--
-- TOC entry 2975 (class 0 OID 75419)
-- Dependencies: 229
-- Data for Name: category; Type: TABLE DATA; Schema: public; Owner: postgres
--

INSERT INTO public.category (categoryid, guid, categoryname, description, datecreated, datemodified, datedeleted) VALUES (21, '569b277a-ee1d-4f16-9be6-e4473febead3', 'Dental Product', 'Built from hattiban Colgate in collabartion with India Colgate', '2020-12-23 15:31:29.315263+05:45', NULL, NULL);
INSERT INTO public.category (categoryid, guid, categoryname, description, datecreated, datemodified, datedeleted) VALUES (22, '1c88facc-9f30-46df-bc2e-faa8de89ffcc', 'Food', NULL, '2020-12-23 15:31:29.315263+05:45', NULL, NULL);
INSERT INTO public.category (categoryid, guid, categoryname, description, datecreated, datemodified, datedeleted) VALUES (23, 'b3b0e1d7-c469-432e-9baa-9bfbc100e988', 'Toilet Product', NULL, '2020-12-23 15:31:29.315263+05:45', NULL, NULL);
INSERT INTO public.category (categoryid, guid, categoryname, description, datecreated, datemodified, datedeleted) VALUES (24, '936f60af-620a-4812-a591-fda17718923d', 'tomato Product', NULL, '2020-12-23 15:31:29.315263+05:45', NULL, NULL);
INSERT INTO public.category (categoryid, guid, categoryname, description, datecreated, datemodified, datedeleted) VALUES (25, 'a9ccd3ce-2905-499f-95f9-8f559cc404b5', 'Chocolate', NULL, '2020-12-23 15:31:29.315263+05:45', NULL, NULL);
INSERT INTO public.category (categoryid, guid, categoryname, description, datecreated, datemodified, datedeleted) VALUES (26, 'f920516f-509d-4d1b-9458-c430135550ae', 'books', 'routine will keep us in track', '2020-12-31 13:47:40+05:45', NULL, NULL);
INSERT INTO public.category (categoryid, guid, categoryname, description, datecreated, datemodified, datedeleted) VALUES (27, 'fdb44ab7-2f01-44dc-a803-76cc64b21bf3', 'books', 'routine will keep us in track', '2020-12-31 13:47:46+05:45', NULL, NULL);
INSERT INTO public.category (categoryid, guid, categoryname, description, datecreated, datemodified, datedeleted) VALUES (28, '2d0b769e-df40-4ae0-9712-628dc62d938b', 'Diary', 'Milk related all products', '2020-12-31 15:59:26+05:45', NULL, NULL);
INSERT INTO public.category (categoryid, guid, categoryname, description, datecreated, datemodified, datedeleted) VALUES (29, '1b9d6acc-cbdd-436f-8bec-59befdef3464', 'Hard Drinks', 'alcohol, beer and wine', '2020-12-31 19:26:33+05:45', NULL, NULL);
INSERT INTO public.category (categoryid, guid, categoryname, description, datecreated, datemodified, datedeleted) VALUES (30, '1b7829fe-7127-4fef-a7f1-3bae22f7b615', 'Solid Food', 'Raw Food Material', '2021-01-03 12:49:25+05:45', NULL, NULL);
INSERT INTO public.category (categoryid, guid, categoryname, description, datecreated, datemodified, datedeleted) VALUES (31, 'f7a59eb9-4c5c-45f5-afa7-27a745361410', 'Electronics', 'Electronic product', '2021-01-03 13:13:13+05:45', NULL, NULL);
INSERT INTO public.category (categoryid, guid, categoryname, description, datecreated, datemodified, datedeleted) VALUES (32, '45ca734b-d3ef-42d2-868f-6fd1d8eb0e84', 'Facial', 'Facial Products', '2021-01-03 13:31:02+05:45', NULL, NULL);
INSERT INTO public.category (categoryid, guid, categoryname, description, datecreated, datemodified, datedeleted) VALUES (33, '16ac3f14-967b-4723-89cf-49b420605f7d', 'Jeans', 'All jeans Product', '2021-01-03 13:34:25+05:45', NULL, NULL);
INSERT INTO public.category (categoryid, guid, categoryname, description, datecreated, datemodified, datedeleted) VALUES (34, '890989e3-cf89-4dc2-bfbb-b4a27626e043', 'IceCream', '', '2021-01-08 13:13:38+05:45', NULL, NULL);
INSERT INTO public.category (categoryid, guid, categoryname, description, datecreated, datemodified, datedeleted) VALUES (35, '6771a0c9-52c4-4feb-ac28-fa13d855575e', 'Electrical', 'All the electrical equipment', '2021-01-14 13:08:21+05:45', NULL, NULL);
INSERT INTO public.category (categoryid, guid, categoryname, description, datecreated, datemodified, datedeleted) VALUES (36, 'dc58523e-cabf-4a41-99ec-67a517192b62', 'Battery', 'All kind of batteries', '2021-01-14 13:10:24+05:45', NULL, NULL);
INSERT INTO public.category (categoryid, guid, categoryname, description, datecreated, datemodified, datedeleted) VALUES (37, 'a1b7c95f-a0b2-40c0-b7e3-c574c7cccac1', 'aaaa', 'aaa', '2021-01-14 13:54:39+05:45', NULL, NULL);
INSERT INTO public.category (categoryid, guid, categoryname, description, datecreated, datemodified, datedeleted) VALUES (38, 'f46a73c9-4868-4c9a-a0d4-5130d9742390', 'life', 'yoga', '2021-01-15 12:23:02+05:45', NULL, NULL);
INSERT INTO public.category (categoryid, guid, categoryname, description, datecreated, datemodified, datedeleted) VALUES (39, '72f1b2be-41c7-4de0-9e58-f43f447e4469', 'tera', 'tera', '2021-01-15 12:23:45+05:45', NULL, NULL);
INSERT INTO public.category (categoryid, guid, categoryname, description, datecreated, datemodified, datedeleted) VALUES (40, 'bdc6e9ed-0c90-408e-8403-e1c2bbc00b23', 'tera12', '', '2021-01-15 12:26:02+05:45', NULL, NULL);


--
-- TOC entry 2989 (class 0 OID 165554)
-- Dependencies: 243
-- Data for Name: customer; Type: TABLE DATA; Schema: public; Owner: postgres
--

INSERT INTO public.customer (customerid, guid, customercategoryid, firstname, lastname, address, phone, email, datecreated, datemodified, datedeleted) VALUES (1, '2757a85c-417a-4c4a-8a44-937ab9cb0acf', 1, 'shreeyum', 'Shrestha', 'Dhapasi', '834535363', 'shreeyum@gmail.com', '2021-01-19 22:17:20+05:45', NULL, NULL);
INSERT INTO public.customer (customerid, guid, customercategoryid, firstname, lastname, address, phone, email, datecreated, datemodified, datedeleted) VALUES (4, '52319520-4ab4-413e-9da1-12c89047d58a', 5, 'Pujan', 'Kc', 'Lubhoo', '9849399058', '', '2021-01-23 11:44:59+05:45', NULL, NULL);
INSERT INTO public.customer (customerid, guid, customercategoryid, firstname, lastname, address, phone, email, datecreated, datemodified, datedeleted) VALUES (3, 'a1e08015-e2ef-403d-bcc8-bab1da9d32be', 1, 'Damodar', 'Shrestha', 'lubhoo', '9851097751', '', '2021-01-23 11:44:30+05:45', NULL, NULL);
INSERT INTO public.customer (customerid, guid, customercategoryid, firstname, lastname, address, phone, email, datecreated, datemodified, datedeleted) VALUES (2, '6652edb3-b837-4922-9f65-08b15fe90109', 1, 'Harsit', 'Shrestha', 'lubhoo', '9843342345', '', '2021-01-23 11:43:44+05:45', NULL, '2021-01-30 17:28:08.086597+05:45');


--
-- TOC entry 2983 (class 0 OID 157313)
-- Dependencies: 237
-- Data for Name: customercategory; Type: TABLE DATA; Schema: public; Owner: postgres
--

INSERT INTO public.customercategory (customercategoryid, guid, categoryname, description, discountpercentage, datecreated, datemodified, datedeleted) VALUES (1, '1d001002-4e6b-4386-85ad-51b649a4a501', 'Family', 'For all the relative', 10, '2021-01-19 10:11:41+05:45', NULL, NULL);
INSERT INTO public.customercategory (customercategoryid, guid, categoryname, description, discountpercentage, datecreated, datemodified, datedeleted) VALUES (2, 'b62c4784-85d8-46d8-8d19-62b0d3e5de5f', 'Friends', 'For all the relative', 7, '2021-01-19 10:15:15+05:45', NULL, '2021-01-19 10:23:54.053123+05:45');
INSERT INTO public.customercategory (customercategoryid, guid, categoryname, description, discountpercentage, datecreated, datemodified, datedeleted) VALUES (4, '72532cf8-592a-4704-9f56-78d7c1cc2adf', 'regular', 'For all customer who visit the mart regularly', 5, '2021-01-19 11:42:03+05:45', NULL, NULL);
INSERT INTO public.customercategory (customercategoryid, guid, categoryname, description, discountpercentage, datecreated, datemodified, datedeleted) VALUES (3, 'c8fb1a42-45c3-4448-827a-c800a28b03d3', 'Friends', 'For all the relative', 7, '2021-01-19 11:32:04+05:45', NULL, '2021-01-19 11:42:21.20918+05:45');
INSERT INTO public.customercategory (customercategoryid, guid, categoryname, description, discountpercentage, datecreated, datemodified, datedeleted) VALUES (5, 'bf98ac4f-2bc0-4dd2-9e86-e090b31656ff', 'friends', 'all the raghav friends', 12, '2021-01-19 12:54:13+05:45', NULL, NULL);
INSERT INTO public.customercategory (customercategoryid, guid, categoryname, description, discountpercentage, datecreated, datemodified, datedeleted) VALUES (6, '97ae3561-2212-4fbe-8715-739dc50f95db', 'friends', 'all the raghav friends', 12, '2021-01-19 12:54:39+05:45', NULL, '2021-01-19 12:54:58.351343+05:45');
INSERT INTO public.customercategory (customercategoryid, guid, categoryname, description, discountpercentage, datecreated, datemodified, datedeleted) VALUES (8, 'bf6c0c32-4a89-4b4b-9c7d-82f27ba764a8', 'dsfdsf', 'sdfsdf', 23, '2021-01-19 13:02:10+05:45', NULL, '2021-01-19 13:02:14.172435+05:45');
INSERT INTO public.customercategory (customercategoryid, guid, categoryname, description, discountpercentage, datecreated, datemodified, datedeleted) VALUES (9, '05fd1c9a-fa32-42f9-a5d7-3724e7424ce6', 'kids', 'all shreeyam friends ', 10, '2021-01-19 16:03:03+05:45', NULL, '2021-01-19 16:03:09.842377+05:45');
INSERT INTO public.customercategory (customercategoryid, guid, categoryname, description, discountpercentage, datecreated, datemodified, datedeleted) VALUES (7, 'e75f26e1-95d6-4f4e-a709-1e83a4b44a3d', 'occasion', 'dashain tiharq', 23, '2021-01-19 12:59:30+05:45', NULL, '2021-01-19 16:03:12.216824+05:45');
INSERT INTO public.customercategory (customercategoryid, guid, categoryname, description, discountpercentage, datecreated, datemodified, datedeleted) VALUES (10, '0074349e-7c21-42e6-b9a2-944244c7ee9e', 'kids', 'all shreeyam friends ', 10, '2021-01-19 16:03:19+05:45', NULL, NULL);


--
-- TOC entry 2987 (class 0 OID 165541)
-- Dependencies: 241
-- Data for Name: paymentmethod; Type: TABLE DATA; Schema: public; Owner: postgres
--

INSERT INTO public.paymentmethod (paymentmethodid, guid, paymentmethod, paymentid, datecreated, datemodified, datedeleted) VALUES (1, 'ad99d341-ba99-4786-aed4-4bfe357bc19c', 'Cash', NULL, '2021-01-19 22:42:04.425836+05:45', NULL, NULL);
INSERT INTO public.paymentmethod (paymentmethodid, guid, paymentmethod, paymentid, datecreated, datemodified, datedeleted) VALUES (2, 'bbedc060-e2da-4a31-8695-43e1ecc1c933', 'Esewa', '9843323571', '2021-01-19 22:42:35.485539+05:45', NULL, NULL);
INSERT INTO public.paymentmethod (paymentmethodid, guid, paymentmethod, paymentid, datecreated, datemodified, datedeleted) VALUES (3, 'f05be3d1-0b5f-44de-b988-f556f17619cd', 'Khalti', '9843323571', '2021-01-19 22:42:43.568013+05:45', NULL, NULL);
INSERT INTO public.paymentmethod (paymentmethodid, guid, paymentmethod, paymentid, datecreated, datemodified, datedeleted) VALUES (4, '6c2e7b1a-5b63-4531-80fe-5b322636afb8', ' VISA', 'E_01314224123124$%R#', '2021-01-20 10:14:47+05:45', NULL, NULL);


--
-- TOC entry 2973 (class 0 OID 75407)
-- Dependencies: 227
-- Data for Name: productdetail; Type: TABLE DATA; Schema: public; Owner: postgres
--

INSERT INTO public.productdetail (productdetailid, guid, productid, barcode, color, size, unit, quantity, datecreated, datemodified, datedeleted, productdetail, batchnumber) VALUES (42, 'ab9904a3-e442-4cd2-a533-47dae3526962', 19, NULL, 'Blue', 'Small', 'piecs', 1, '2020-12-23 15:31:29.315263+05:45', NULL, NULL, 'For Kids', NULL);
INSERT INTO public.productdetail (productdetailid, guid, productid, barcode, color, size, unit, quantity, datecreated, datemodified, datedeleted, productdetail, batchnumber) VALUES (43, '894d64bf-b007-4e4c-b1a8-98191ad9c190', 19, NULL, 'Blue', 'Medium', 'piecs', 1, '2020-12-23 15:31:29.315263+05:45', NULL, NULL, 'For Adults', NULL);
INSERT INTO public.productdetail (productdetailid, guid, productid, barcode, color, size, unit, quantity, datecreated, datemodified, datedeleted, productdetail, batchnumber) VALUES (51, '7a50ad2d-85d9-4218-9eab-40e632cf70da', 21, NULL, 'white', 'Small', '12piece/box', 1, '2020-12-23 15:31:29.315263+05:45', NULL, NULL, 'For Infants', NULL);
INSERT INTO public.productdetail (productdetailid, guid, productid, barcode, color, size, unit, quantity, datecreated, datemodified, datedeleted, productdetail, batchnumber) VALUES (52, '630f698d-4374-4af5-adc1-6eac26e83fe0', 21, NULL, 'white', 'Medium', '4piece/box', 1, '2020-12-23 15:31:29.315263+05:45', NULL, NULL, 'For 2 years old kids', NULL);
INSERT INTO public.productdetail (productdetailid, guid, productid, barcode, color, size, unit, quantity, datecreated, datemodified, datedeleted, productdetail, batchnumber) VALUES (53, '84b12955-6109-4073-afa2-5cb31297b0ba', 21, NULL, 'white', 'Large', 'box', 1, '2020-12-23 15:31:29.315263+05:45', NULL, NULL, 'For 4 years old kids', NULL);
INSERT INTO public.productdetail (productdetailid, guid, productid, barcode, color, size, unit, quantity, datecreated, datemodified, datedeleted, productdetail, batchnumber) VALUES (54, '254cf4e5-b8ce-49a6-bc94-116f2e2681b0', 22, NULL, 'white', 'Large', 'box', 1, '2020-12-23 15:31:29.315263+05:45', NULL, NULL, 'For 4 years old kids', NULL);
INSERT INTO public.productdetail (productdetailid, guid, productid, barcode, color, size, unit, quantity, datecreated, datemodified, datedeleted, productdetail, batchnumber) VALUES (59, '1a0ca5c8-8afb-4b8b-8a17-df8e5964b047', 24, NULL, NULL, 'Large', '100piece/box', 1, '2020-12-23 15:31:29.315263+05:45', NULL, NULL, 'Large Snikers', NULL);
INSERT INTO public.productdetail (productdetailid, guid, productid, barcode, color, size, unit, quantity, datecreated, datemodified, datedeleted, productdetail, batchnumber) VALUES (60, '5a66df75-ce17-4738-8ee9-95ffb9de66fb', 24, NULL, NULL, 'Large', 'piecs', 1, '2020-12-23 15:31:29.315263+05:45', NULL, NULL, 'Large Snikers', NULL);
INSERT INTO public.productdetail (productdetailid, guid, productid, barcode, color, size, unit, quantity, datecreated, datemodified, datedeleted, productdetail, batchnumber) VALUES (61, '521ba11c-27a4-4a98-b11a-242522b538ef', 24, NULL, NULL, 'Medium', '100piece/box', 1, '2020-12-23 15:31:29.315263+05:45', NULL, NULL, 'Medium Snikers', NULL);
INSERT INTO public.productdetail (productdetailid, guid, productid, barcode, color, size, unit, quantity, datecreated, datemodified, datedeleted, productdetail, batchnumber) VALUES (62, '68978f46-e0bd-4765-993f-372d90c99f68', 24, NULL, NULL, 'Medium', 'piecs', 1, '2020-12-23 15:31:29.315263+05:45', NULL, NULL, 'Medium Snikers', NULL);
INSERT INTO public.productdetail (productdetailid, guid, productid, barcode, color, size, unit, quantity, datecreated, datemodified, datedeleted, productdetail, batchnumber) VALUES (57, '770e0dbe-772e-44c1-8b6c-f103b7996922', 23, NULL, NULL, 'Medium', '100piece/box', 1, '2020-12-23 15:31:29.315263+05:45', NULL, NULL, 'two bar kitkat', NULL);
INSERT INTO public.productdetail (productdetailid, guid, productid, barcode, color, size, unit, quantity, datecreated, datemodified, datedeleted, productdetail, batchnumber) VALUES (58, '4661a584-3c70-4f2d-a17f-e41d29c0ac10', 23, NULL, NULL, 'Medium', 'piecs', 1, '2020-12-23 15:31:29.315263+05:45', NULL, NULL, 'two bar kitkat', NULL);
INSERT INTO public.productdetail (productdetailid, guid, productid, barcode, color, size, unit, quantity, datecreated, datemodified, datedeleted, productdetail, batchnumber) VALUES (56, 'bb7b76bf-91a6-4db3-9375-1934fc81e781', 23, NULL, NULL, 'Large', 'piecs', 1, '2020-12-23 15:31:29.315263+05:45', NULL, NULL, 'four bar kitkat', NULL);
INSERT INTO public.productdetail (productdetailid, guid, productid, barcode, color, size, unit, quantity, datecreated, datemodified, datedeleted, productdetail, batchnumber) VALUES (55, '8925f8d8-db36-4c7f-8e87-126b248fbb19', 23, NULL, NULL, 'Large', '100piece/box', 1, '2020-12-23 15:31:29.315263+05:45', NULL, NULL, 'four bar kitkat', NULL);
INSERT INTO public.productdetail (productdetailid, guid, productid, barcode, color, size, unit, quantity, datecreated, datemodified, datedeleted, productdetail, batchnumber) VALUES (65, 'bba638b6-7fea-43a4-86a8-0fceb16da840', 60, '423523', '', '', 'Piece', 1, '2021-01-08 12:34:19+05:45', '2021-01-08 12:34:07+05:45', NULL, '3 bar', NULL);
INSERT INTO public.productdetail (productdetailid, guid, productid, barcode, color, size, unit, quantity, datecreated, datemodified, datedeleted, productdetail, batchnumber) VALUES (66, 'c1c9708c-79e2-4a20-961b-ce1c9394f9a4', 27, 's234', '', '', 'piece', 2, '2021-01-08 12:37:08+05:45', '2021-01-08 12:37:08+05:45', NULL, '3 bar', NULL);
INSERT INTO public.productdetail (productdetailid, guid, productid, barcode, color, size, unit, quantity, datecreated, datemodified, datedeleted, productdetail, batchnumber) VALUES (67, '1b0942b0-66ff-434a-b071-039f575f0401', 27, 'w23', '', '', 'piece', 2, '2021-01-08 12:38:27+05:45', '2021-01-08 12:38:27+05:45', NULL, '5 bar', NULL);
INSERT INTO public.productdetail (productdetailid, guid, productid, barcode, color, size, unit, quantity, datecreated, datemodified, datedeleted, productdetail, batchnumber) VALUES (68, 'a29d8b08-0255-4ea8-b75d-39c0a6033bac', 33, '324234', '', '', 'ltr', 5, '2021-01-08 13:07:36+05:45', '2021-01-08 13:07:36+05:45', NULL, 'Taga Dhao', NULL);
INSERT INTO public.productdetail (productdetailid, guid, productid, barcode, color, size, unit, quantity, datecreated, datemodified, datedeleted, productdetail, batchnumber) VALUES (69, '912c4eae-1dc3-46ac-bbea-d366b18451f2', 65, '5345', '', '', 'piece', 1, '2021-01-08 13:12:23+05:45', '2021-01-08 13:12:23+05:45', NULL, 'Big Kurkure', NULL);
INSERT INTO public.productdetail (productdetailid, guid, productid, barcode, color, size, unit, quantity, datecreated, datemodified, datedeleted, productdetail, batchnumber) VALUES (70, 'c59bab7a-1a8f-42fa-a163-56ad9f942af3', 27, NULL, NULL, NULL, 'piece', 111, '2021-01-08 22:03:36+05:45', '2021-01-08 22:03:35+05:45', NULL, NULL, NULL);
INSERT INTO public.productdetail (productdetailid, guid, productid, barcode, color, size, unit, quantity, datecreated, datemodified, datedeleted, productdetail, batchnumber) VALUES (71, '6846528c-611c-48e5-a559-06fbfb0980e6', 64, '435345', '', '', '2', 22222, '2021-01-14 06:23:42+05:45', '2021-01-14 06:23:41+05:45', NULL, 'Hot engineers', NULL);
INSERT INTO public.productdetail (productdetailid, guid, productid, barcode, color, size, unit, quantity, datecreated, datemodified, datedeleted, productdetail, batchnumber) VALUES (44, '00b0ba2e-019b-4058-98da-f3e6efca7ba8', 20, NULL, 'null', 'Null', '25kg/bora', 1, '2020-12-23 15:31:29.315263+05:45', NULL, NULL, 'Sugar 25Kg Bora', NULL);
INSERT INTO public.productdetail (productdetailid, guid, productid, barcode, color, size, unit, quantity, datecreated, datemodified, datedeleted, productdetail, batchnumber) VALUES (46, '16e36279-fe99-497e-878b-7b0b803a3359', 20, NULL, 'null', 'Null', 'kg', 1, '2020-12-23 15:31:29.315263+05:45', NULL, NULL, 'Sugar 1Kg', NULL);
INSERT INTO public.productdetail (productdetailid, guid, productid, barcode, color, size, unit, quantity, datecreated, datemodified, datedeleted, productdetail, batchnumber) VALUES (47, 'd8f393f2-5d8c-482e-8d44-dbd0e00dda3c', 20, NULL, 'null', 'Null', 'kg', 0.5, '2020-12-23 15:31:29.315263+05:45', NULL, NULL, 'Sugar 0.5Kg', NULL);
INSERT INTO public.productdetail (productdetailid, guid, productid, barcode, color, size, unit, quantity, datecreated, datemodified, datedeleted, productdetail, batchnumber) VALUES (48, '38bafc77-6413-44d7-89b3-5dc6b877d822', 20, NULL, 'null', 'Null', '30kg/bora', 1, '2020-12-23 15:31:29.315263+05:45', NULL, '2021-01-15 16:46:51.383414+05:45', 'Masaura', NULL);
INSERT INTO public.productdetail (productdetailid, guid, productid, barcode, color, size, unit, quantity, datecreated, datemodified, datedeleted, productdetail, batchnumber) VALUES (49, 'edb81055-0f58-4a91-8a63-e391d84342bb', 20, NULL, 'null', 'Null', 'kg', 1, '2020-12-23 15:31:29.315263+05:45', NULL, '2021-01-15 16:46:51.383414+05:45', 'Masaura', NULL);
INSERT INTO public.productdetail (productdetailid, guid, productid, barcode, color, size, unit, quantity, datecreated, datemodified, datedeleted, productdetail, batchnumber) VALUES (50, 'ea71f3af-ccbf-4306-aa59-92014736cce1', 20, NULL, 'null', 'Null', 'kg', 0.5, '2020-12-23 15:31:29.315263+05:45', NULL, '2021-01-15 16:46:51.383414+05:45', 'Masaura', NULL);
INSERT INTO public.productdetail (productdetailid, guid, productid, barcode, color, size, unit, quantity, datecreated, datemodified, datedeleted, productdetail, batchnumber) VALUES (45, 'b18663af-93f0-4e85-a0d2-e1b7ac50b87c', 20, NULL, 'null', 'Null', 'kg', 1, '2020-12-23 15:31:29.315263+05:45', NULL, '2021-01-15 16:46:51.383414+05:45', 'Sugar', NULL);
INSERT INTO public.productdetail (productdetailid, guid, productid, barcode, color, size, unit, quantity, datecreated, datemodified, datedeleted, productdetail, batchnumber) VALUES (64, '749543cd-0d05-4779-9306-02f6adf36519', 20, '324235', NULL, NULL, 'Kg', 6, '2021-01-07 21:34:35+05:45', '2021-01-07 21:34:27+05:45', '2021-01-15 16:47:35.065757+05:45', NULL, NULL);
INSERT INTO public.productdetail (productdetailid, guid, productid, barcode, color, size, unit, quantity, datecreated, datemodified, datedeleted, productdetail, batchnumber) VALUES (63, 'd878a6e5-d81f-41bd-87ae-aa96b54608c2', 20, '324235', NULL, NULL, 'Kg', 6, '2021-01-07 20:45:25+05:45', '2021-01-07 20:45:13+05:45', '2021-01-15 16:47:35.065757+05:45', 'Sugar Item', NULL);


--
-- TOC entry 2979 (class 0 OID 99971)
-- Dependencies: 233
-- Data for Name: productentry; Type: TABLE DATA; Schema: public; Owner: postgres
--

INSERT INTO public.productentry (productentryid, guid, supplierid, batchnumber, productid, productdetailid, quantity, unit, manufacturedate, expiredate, costamount, discountamount, totalamount, paidamount, dueamount, datecreated, datemodified, datedeleted) VALUES (123, 'c423b219-48cf-4fac-844a-380c1cfc781d', 19, '', 65, 69, 600, 'packet', '2020-12-02 05:45:00+05:45', '2022-12-02 05:45:00+05:45', 10000, 2000, 8000, 6000, 2000, '2021-01-26 19:57:39.937027+05:45', NULL, NULL);
INSERT INTO public.productentry (productentryid, guid, supplierid, batchnumber, productid, productdetailid, quantity, unit, manufacturedate, expiredate, costamount, discountamount, totalamount, paidamount, dueamount, datecreated, datemodified, datedeleted) VALUES (124, '186188fa-f2ef-44ff-894c-b0cab4a51458', 19, '', 65, 69, 200, 'packet', '2020-12-02 05:45:00+05:45', '2022-12-02 05:45:00+05:45', 10000, 2000, 8000, 6000, 2000, '2021-01-26 19:57:58.718955+05:45', NULL, '2021-01-26 19:58:15.680222+05:45');
INSERT INTO public.productentry (productentryid, guid, supplierid, batchnumber, productid, productdetailid, quantity, unit, manufacturedate, expiredate, costamount, discountamount, totalamount, paidamount, dueamount, datecreated, datemodified, datedeleted) VALUES (125, '6360763f-4f4e-4441-9170-c27a31ca2aa0', 23, '', 23, 58, 400, 'packet', '2020-11-02 05:45:00+05:45', '2022-11-02 05:45:00+05:45', 1000, 0, 1000, 0, 1000, '2021-01-26 20:00:10.103819+05:45', NULL, NULL);
INSERT INTO public.productentry (productentryid, guid, supplierid, batchnumber, productid, productdetailid, quantity, unit, manufacturedate, expiredate, costamount, discountamount, totalamount, paidamount, dueamount, datecreated, datemodified, datedeleted) VALUES (126, 'f84da7ab-d1b6-4fbc-b0a0-514f88c572ae', 23, '', 20, 46, 5000, 'packet', '2020-10-02 05:45:00+05:45', '2022-10-02 05:45:00+05:45', 500000, 0, 500000, 0, 500000, '2021-01-26 20:03:11.012326+05:45', NULL, NULL);
INSERT INTO public.productentry (productentryid, guid, supplierid, batchnumber, productid, productdetailid, quantity, unit, manufacturedate, expiredate, costamount, discountamount, totalamount, paidamount, dueamount, datecreated, datemodified, datedeleted) VALUES (127, 'a0a2e21f-4227-449b-af6c-12ac61580678', 23, '', 20, 44, 50, 'packet', '2020-10-02 05:45:00+05:45', '2022-10-02 05:45:00+05:45', 500000, 0, 500000, 0, 500000, '2021-01-26 20:03:32.50072+05:45', NULL, NULL);
INSERT INTO public.productentry (productentryid, guid, supplierid, batchnumber, productid, productdetailid, quantity, unit, manufacturedate, expiredate, costamount, discountamount, totalamount, paidamount, dueamount, datecreated, datemodified, datedeleted) VALUES (128, '3e5092c8-1752-40e2-bbfb-daca4c7cdb75', 23, '', 20, 47, 5000, 'packet', '2020-10-02 05:45:00+05:45', '2022-10-02 05:45:00+05:45', 250000, 0, 250000, 0, 250000, '2021-01-26 20:04:03.23676+05:45', NULL, NULL);
INSERT INTO public.productentry (productentryid, guid, supplierid, batchnumber, productid, productdetailid, quantity, unit, manufacturedate, expiredate, costamount, discountamount, totalamount, paidamount, dueamount, datecreated, datemodified, datedeleted) VALUES (132, '5657944c-f189-47c9-a682-da521f5d9b83', 19, '', 60, 65, 13, 'piece', '1212-12-12 05:41:16+05:41:16', '1212-12-12 05:41:16+05:41:16', 1300, 0, 1300, 1000, 1200, '2021-01-27 21:56:04.269198+05:45', NULL, NULL);
INSERT INTO public.productentry (productentryid, guid, supplierid, batchnumber, productid, productdetailid, quantity, unit, manufacturedate, expiredate, costamount, discountamount, totalamount, paidamount, dueamount, datecreated, datemodified, datedeleted) VALUES (133, '0028f233-35e3-4cf3-a079-0f12ad05900a', 22, '', 24, 59, 400, 'pcs', '2020-12-12 05:45:00+05:45', '2022-12-12 05:45:00+05:45', 10000, 1000, 9000, 9000, 8100, '2021-01-28 09:10:58.035293+05:45', NULL, NULL);
INSERT INTO public.productentry (productentryid, guid, supplierid, batchnumber, productid, productdetailid, quantity, unit, manufacturedate, expiredate, costamount, discountamount, totalamount, paidamount, dueamount, datecreated, datemodified, datedeleted) VALUES (129, '5d2fafe0-f27a-4b40-abb1-aaf3fb9e2428', 19, 'raghab101', 20, NULL, 5, '1kg', '2020-10-28 05:45:00+05:45', '2021-05-06 05:45:00+05:45', 22000, 2000, 20000, 10000, 10000, '2021-01-27 20:27:31.812346+05:45', NULL, '2021-01-28 14:53:48.672131+05:45');
INSERT INTO public.productentry (productentryid, guid, supplierid, batchnumber, productid, productdetailid, quantity, unit, manufacturedate, expiredate, costamount, discountamount, totalamount, paidamount, dueamount, datecreated, datemodified, datedeleted) VALUES (130, '444bfdea-5a9b-479e-b38b-3fbfa565521c', 19, 'raghab23101', 20, NULL, 5, '1kg', '2020-10-28 05:45:00+05:45', '2021-05-06 05:45:00+05:45', 22000, 2000, 20000, 10000, 10000, '2021-01-27 20:40:29.419121+05:45', NULL, '2021-01-28 14:53:51.097232+05:45');
INSERT INTO public.productentry (productentryid, guid, supplierid, batchnumber, productid, productdetailid, quantity, unit, manufacturedate, expiredate, costamount, discountamount, totalamount, paidamount, dueamount, datecreated, datemodified, datedeleted) VALUES (131, 'a40820c8-5c43-46e6-93fb-8c4a24ef9cf9', 19, 'raghab23101', 20, NULL, 5, '1kg', '2020-10-28 00:00:00+05:45', '2021-05-06 00:00:00+05:45', 22000, 2000, 20000, 10000, 10000, '2021-01-27 20:44:15.978677+05:45', NULL, '2021-01-28 14:53:52.255005+05:45');
INSERT INTO public.productentry (productentryid, guid, supplierid, batchnumber, productid, productdetailid, quantity, unit, manufacturedate, expiredate, costamount, discountamount, totalamount, paidamount, dueamount, datecreated, datemodified, datedeleted) VALUES (134, '0f8f07c2-e5fb-4f38-9322-85ce12e1809d', 20, '', 20, 44, 12, 'piece', '2021-01-30 05:45:00+05:45', '2022-12-12 05:45:00+05:45', 78, 8, 70, 61, 10, '2021-01-30 12:26:11.304499+05:45', NULL, NULL);


--
-- TOC entry 2971 (class 0 OID 75393)
-- Dependencies: 225
-- Data for Name: products; Type: TABLE DATA; Schema: public; Owner: postgres
--

INSERT INTO public.products (productid, guid, productname, categoryid, brand, datecreated, datemodified, datedeleted) VALUES (22, '95fc0474-28d9-44cb-9805-b8fbe6eddace', 'Huggiesdfadfs Diaperq', 24, 'Huggies', '2020-12-23 15:31:29.315263+05:45', NULL, '2020-12-31 13:27:56.938493+05:45');
INSERT INTO public.products (productid, guid, productname, categoryid, brand, datecreated, datemodified, datedeleted) VALUES (25, '146aebe8-8552-4f07-8f30-581b6e241635', '', 25, '', '2020-12-31 14:03:08+05:45', '2020-12-31 14:03:04+05:45', '2020-12-31 14:14:40.416575+05:45');
INSERT INTO public.products (productid, guid, productname, categoryid, brand, datecreated, datemodified, datedeleted) VALUES (21, 'a3f5bb5b-c9a5-42e1-9c59-e2c83c9ad94d', 'Huggies Diaperq', 23, 'Huggies', '2020-12-23 15:31:29.315263+05:45', NULL, '2021-01-02 21:51:17.041871+05:45');
INSERT INTO public.products (productid, guid, productname, categoryid, brand, datecreated, datemodified, datedeleted) VALUES (28, '1328759e-fb60-4cb6-8c8a-145e86d033b0', 'ChocoPie', 25, 'Lotte', '2020-12-31 14:39:17+05:45', '2020-12-31 14:39:15+05:45', '2021-01-07 18:51:04.618845+05:45');
INSERT INTO public.products (productid, guid, productname, categoryid, brand, datecreated, datemodified, datedeleted) VALUES (57, 'de04b880-6edf-48f4-9f46-e949e66ad96e', 'finger', 31, 'Nestle', '2021-01-04 13:55:24+05:45', '2021-01-04 13:55:24+05:45', '2021-01-14 15:53:23.372848+05:45');
INSERT INTO public.products (productid, guid, productname, categoryid, brand, datecreated, datemodified, datedeleted) VALUES (54, 'dc6dd3cd-c580-48ba-bb4e-284cc0136386', 'finger', 21, 'Cadbury', '2021-01-04 13:52:03+05:45', '2021-01-04 13:52:03+05:45', '2021-01-14 15:53:25.138776+05:45');
INSERT INTO public.products (productid, guid, productname, categoryid, brand, datecreated, datemodified, datedeleted) VALUES (61, '6e9ec8cf-68c6-45e1-8418-5647ae86bf64', 'ragaf', 21, 'sdfadf', '2021-01-04 14:04:17+05:45', '2021-01-04 14:04:17+05:45', '2021-01-14 15:53:41.303574+05:45');
INSERT INTO public.products (productid, guid, productname, categoryid, brand, datecreated, datemodified, datedeleted) VALUES (64, 'ef7415e9-e722-4686-87e8-369211b282cd', 'Engineering', 31, 'Sagarmatha', '2021-01-04 17:47:18+05:45', '2021-01-04 17:47:18+05:45', '2021-01-14 15:57:17.385672+05:45');
INSERT INTO public.products (productid, guid, productname, categoryid, brand, datecreated, datemodified, datedeleted) VALUES (62, '92b577e5-cc69-498f-8268-8e5e45dff3e5', 'Interior wall primer 20L', 22, 'Nestle', '2021-01-04 17:36:17+05:45', '2021-01-04 17:36:17+05:45', '2021-01-14 15:57:56.576624+05:45');
INSERT INTO public.products (productid, guid, productname, categoryid, brand, datecreated, datemodified, datedeleted) VALUES (40, '787fddb9-9d24-4fd0-9c54-03c937a0a29e', 'sdfsdf', 30, 'sdsfsdf', '2021-01-04 10:21:48+05:45', '2021-01-04 10:21:48+05:45', '2021-01-04 13:59:51.991486+05:45');
INSERT INTO public.products (productid, guid, productname, categoryid, brand, datecreated, datemodified, datedeleted) VALUES (41, 'f08fd21c-c576-4e8c-b967-ceb31846395d', 'asdasd', 21, 'asdasd', '2021-01-04 10:26:05+05:45', '2021-01-04 10:26:05+05:45', '2021-01-04 13:59:52.791321+05:45');
INSERT INTO public.products (productid, guid, productname, categoryid, brand, datecreated, datemodified, datedeleted) VALUES (42, 'd1a0b347-eb6f-4cdd-bba5-304de6463701', 'M', 21, 'Nestle', '2021-01-04 10:49:50+05:45', '2021-01-04 10:49:49+05:45', '2021-01-04 13:59:53.241661+05:45');
INSERT INTO public.products (productid, guid, productname, categoryid, brand, datecreated, datemodified, datedeleted) VALUES (43, '65708a03-b813-46c4-a440-812880526eb9', 'aq', 30, 'Nestle', '2021-01-04 11:09:52+05:45', '2021-01-04 11:09:52+05:45', '2021-01-04 13:59:53.455739+05:45');
INSERT INTO public.products (productid, guid, productname, categoryid, brand, datecreated, datemodified, datedeleted) VALUES (44, '560dae7f-849d-448a-9e7e-966429746605', 'Milky Bar', 22, 'Dhara ', '2021-01-04 11:51:28+05:45', '2021-01-04 11:51:28+05:45', '2021-01-04 13:59:53.694652+05:45');
INSERT INTO public.products (productid, guid, productname, categoryid, brand, datecreated, datemodified, datedeleted) VALUES (45, 'c64904e5-a690-4664-8e65-1519aaf0f100', 'sfd', 21, 'Nestle', '2021-01-04 11:53:14+05:45', '2021-01-04 11:53:14+05:45', '2021-01-04 13:59:53.897093+05:45');
INSERT INTO public.products (productid, guid, productname, categoryid, brand, datecreated, datemodified, datedeleted) VALUES (46, '1df7ac12-9407-4b80-9a5b-7ad6b2b629a6', 'Interior wall primer 20L', 22, 'Nestle', '2021-01-04 11:56:41+05:45', '2021-01-04 11:56:41+05:45', '2021-01-04 13:59:54.112288+05:45');
INSERT INTO public.products (productid, guid, productname, categoryid, brand, datecreated, datemodified, datedeleted) VALUES (47, '628cafc2-232e-415d-9619-95baf8e07bdf', 'Interior wall primer 20L', 22, 'Nestle', '2021-01-04 12:36:31+05:45', '2021-01-04 12:36:31+05:45', '2021-01-04 13:59:54.672298+05:45');
INSERT INTO public.products (productid, guid, productname, categoryid, brand, datecreated, datemodified, datedeleted) VALUES (48, '961483f3-077a-4fc3-9696-b885cd979094', 'teryer', 22, 'totti', '2021-01-04 12:37:24+05:45', '2021-01-04 12:37:24+05:45', '2021-01-04 13:59:55.079036+05:45');
INSERT INTO public.products (productid, guid, productname, categoryid, brand, datecreated, datemodified, datedeleted) VALUES (49, '8d88831a-402a-4c59-94ba-93429f752933', 'finger', 21, 'Nestle', '2021-01-04 12:39:50+05:45', '2021-01-04 12:39:50+05:45', '2021-01-04 13:59:55.311048+05:45');
INSERT INTO public.products (productid, guid, productname, categoryid, brand, datecreated, datemodified, datedeleted) VALUES (50, 'fa165818-0888-449a-8a6f-fb46f4ca608f', 'M', 21, 'Lotte', '2021-01-04 12:41:59+05:45', '2021-01-04 12:41:59+05:45', '2021-01-04 13:59:55.516046+05:45');
INSERT INTO public.products (productid, guid, productname, categoryid, brand, datecreated, datemodified, datedeleted) VALUES (51, '5bbb9247-2655-4fac-841a-0e7d1eeb58ae', 'Milky Bar', 27, 'Cadbury', '2021-01-04 13:03:06+05:45', '2021-01-04 13:03:06+05:45', '2021-01-04 13:59:55.758455+05:45');
INSERT INTO public.products (productid, guid, productname, categoryid, brand, datecreated, datemodified, datedeleted) VALUES (52, 'eec58177-ace5-437f-a0e7-11e6aed7f012', 'M', 22, 'we', '2021-01-04 13:04:09+05:45', '2021-01-04 13:04:09+05:45', '2021-01-04 13:59:56.040155+05:45');
INSERT INTO public.products (productid, guid, productname, categoryid, brand, datecreated, datemodified, datedeleted) VALUES (56, '94f9bcc3-86ef-47cb-bcbf-a34cb25e1e36', 'Interior wall primer 20L', 21, 'Cadbury', '2021-01-04 13:54:42+05:45', '2021-01-04 13:54:42+05:45', '2021-01-14 15:57:57.617492+05:45');
INSERT INTO public.products (productid, guid, productname, categoryid, brand, datecreated, datemodified, datedeleted) VALUES (59, '1018bde6-efe5-410f-849e-8a6e8a737ed2', 'Diary Milk Silk', 23, 'Nestle', '2021-01-04 14:02:00+05:45', '2021-01-04 14:02:00+05:45', '2021-01-14 15:58:22.919684+05:45');
INSERT INTO public.products (productid, guid, productname, categoryid, brand, datecreated, datemodified, datedeleted) VALUES (37, '4710c057-aed4-4dc5-8cba-2c6ede8e6ac9', 'Sunflower Oil', 22, '9999', '2021-01-03 10:50:42+05:45', '2021-01-03 10:50:42+05:45', NULL);
INSERT INTO public.products (productid, guid, productname, categoryid, brand, datecreated, datemodified, datedeleted) VALUES (60, '763fce5a-b4a1-4f2e-9dfe-947002a0252c', 'Milky Bar', 22, 'totti', '2021-01-04 14:03:06+05:45', '2021-01-04 14:03:06+05:45', NULL);
INSERT INTO public.products (productid, guid, productname, categoryid, brand, datecreated, datemodified, datedeleted) VALUES (27, '83689929-ff74-466c-b022-7bfd21199f3f', 'Milky Bar', 25, 'Nestle', '2020-12-31 14:14:26+05:45', '2020-12-31 14:14:16+05:45', NULL);
INSERT INTO public.products (productid, guid, productname, categoryid, brand, datecreated, datemodified, datedeleted) VALUES (32, '826cd340-ebf2-4e7d-8c9f-4ca6e2b17e25', 'Eclairs', 25, 'Cadbury', '2020-12-31 14:52:58+05:45', '2020-12-31 14:52:54+05:45', NULL);
INSERT INTO public.products (productid, guid, productname, categoryid, brand, datecreated, datemodified, datedeleted) VALUES (36, 'ac0113aa-ae79-4daf-810e-de398dc0d57c', 'Sunflower Oil', 22, 'Dhara ', '2021-01-03 10:29:02+05:45', '2021-01-03 10:29:02+05:45', NULL);
INSERT INTO public.products (productid, guid, productname, categoryid, brand, datecreated, datemodified, datedeleted) VALUES (39, '62cb7850-0711-4d01-860a-12d04cdaa59d', 'White Wine Face Wash', 32, 'Himalayan herbal', '2021-01-03 13:50:38+05:45', '2021-01-03 13:50:38+05:45', NULL);
INSERT INTO public.products (productid, guid, productname, categoryid, brand, datecreated, datemodified, datedeleted) VALUES (35, '73a98e70-21a1-48fe-a86c-4a8b05fd1b6b', 'Hasmola Pachak', 25, 'Dugar Products', '2021-01-03 10:24:49+05:45', '2021-01-03 10:24:49+05:45', NULL);
INSERT INTO public.products (productid, guid, productname, categoryid, brand, datecreated, datemodified, datedeleted) VALUES (34, '80f031d2-3636-4889-85a4-1bf8c95684e2', 'Red Label', 29, 'Johnny walker', '2020-12-31 19:27:07+05:45', '2020-12-31 19:27:07+05:45', NULL);
INSERT INTO public.products (productid, guid, productname, categoryid, brand, datecreated, datemodified, datedeleted) VALUES (19, '49a0be67-98ab-4e95-a1f8-622d4209e244', 'Colgate toothbrush', 21, 'Colage', '2020-12-23 15:31:29.315263+05:45', NULL, NULL);
INSERT INTO public.products (productid, guid, productname, categoryid, brand, datecreated, datemodified, datedeleted) VALUES (20, '3455b70d-5543-4bbe-884f-c168cc081764', 'RaRa Sugar', 22, 'RaRa', '2020-12-23 15:31:29.315263+05:45', NULL, NULL);
INSERT INTO public.products (productid, guid, productname, categoryid, brand, datecreated, datemodified, datedeleted) VALUES (31, '312b6202-1421-416c-8cac-c2fcf177698d', 'Diary Milk Silk', 25, 'Cadbury', '2020-12-31 14:48:32+05:45', '2020-12-31 14:48:31+05:45', NULL);
INSERT INTO public.products (productid, guid, productname, categoryid, brand, datecreated, datemodified, datedeleted) VALUES (38, 'f3ad0d2f-04a6-41fe-b5c3-5e4754a6b796', 'Red WIne Face wash', 32, 'Himalayan Herbal', '2021-01-03 13:38:18+05:45', '2021-01-03 13:38:18+05:45', NULL);
INSERT INTO public.products (productid, guid, productname, categoryid, brand, datecreated, datemodified, datedeleted) VALUES (23, 'eef51db7-1978-417b-9144-4f842a378f55', 'Kitkat', 25, 'Nestle', '2020-12-23 15:31:29.315263+05:45', NULL, NULL);
INSERT INTO public.products (productid, guid, productname, categoryid, brand, datecreated, datemodified, datedeleted) VALUES (24, 'aaa25d6d-8ff4-4704-930e-f4783f6afc43', 'Snikers', 25, 'Mars', '2020-12-23 15:31:29.315263+05:45', NULL, NULL);
INSERT INTO public.products (productid, guid, productname, categoryid, brand, datecreated, datemodified, datedeleted) VALUES (26, '3bd35fc8-d96a-4877-bc91-1deea444a384', 'RaRa Chaomin', 22, 'RaRa', '2020-12-31 14:07:18+05:45', '2020-12-31 14:07:00+05:45', NULL);
INSERT INTO public.products (productid, guid, productname, categoryid, brand, datecreated, datemodified, datedeleted) VALUES (33, 'ef0f226b-0a97-4b79-a4b8-61314805c127', 'JUJU Dhao', 28, 'JUJU', '2020-12-31 16:00:22+05:45', '2020-12-31 16:00:22+05:45', NULL);
INSERT INTO public.products (productid, guid, productname, categoryid, brand, datecreated, datemodified, datedeleted) VALUES (29, '35a53613-f446-4304-a831-b572b4c4b920', 'Diary Milk', 25, 'Cadbury', '2020-12-31 14:41:23+05:45', '2020-12-31 14:41:22+05:45', NULL);
INSERT INTO public.products (productid, guid, productname, categoryid, brand, datecreated, datemodified, datedeleted) VALUES (65, '728b7b5e-484f-4afa-8866-4e9617daa45e', 'Kurkure', 22, 'corn puffs', '2021-01-08 13:11:41+05:45', '2021-01-08 13:11:41+05:45', NULL);
INSERT INTO public.products (productid, guid, productname, categoryid, brand, datecreated, datemodified, datedeleted) VALUES (66, 'd3744fc8-30af-4eb7-86d0-1912384f2cf5', 'RaRa Chaomin', 22, 'RaRa', '2021-01-09 13:25:39+05:45', '2021-01-09 13:25:39+05:45', NULL);
INSERT INTO public.products (productid, guid, productname, categoryid, brand, datecreated, datemodified, datedeleted) VALUES (67, '405414be-41f8-4fc2-a151-70d797ec7b03', 'RaRa Chaomindsfs', 22, 'RaRa', '2021-01-13 13:59:46+05:45', '2021-01-13 13:59:46+05:45', NULL);
INSERT INTO public.products (productid, guid, productname, categoryid, brand, datecreated, datemodified, datedeleted) VALUES (71, '88b981ea-0b8d-4234-8764-899e23e8f040', 'A Trump', 22, 'Asia', '2021-01-14 13:49:50+05:45', '2021-01-14 13:49:50+05:45', '2021-01-14 15:52:35.608176+05:45');
INSERT INTO public.products (productid, guid, productname, categoryid, brand, datecreated, datemodified, datedeleted) VALUES (72, '8b229d6e-65ed-4047-83ed-35e467da7adb', 'A Trump', 22, 'Asia', '2021-01-14 13:50:55+05:45', '2021-01-14 13:50:55+05:45', '2021-01-14 15:52:40.064751+05:45');
INSERT INTO public.products (productid, guid, productname, categoryid, brand, datecreated, datemodified, datedeleted) VALUES (69, 'e9264534-67bb-4f8c-a17b-83809780e78d', 'alibaba chips', 22, 'alibaba', '2021-01-14 09:21:57+05:45', '2021-01-14 09:21:57+05:45', '2021-01-14 15:53:02.852515+05:45');
INSERT INTO public.products (productid, guid, productname, categoryid, brand, datecreated, datemodified, datedeleted) VALUES (70, '4d60ed8e-cf43-455e-9629-f3cc2c568a5d', 'Asian chip', 22, 'Asia', '2021-01-14 13:49:06+05:45', '2021-01-14 13:49:06+05:45', '2021-01-14 15:53:04.114818+05:45');
INSERT INTO public.products (productid, guid, productname, categoryid, brand, datecreated, datemodified, datedeleted) VALUES (74, 'cfd4feed-6711-450b-8554-66a0ccf0ec96', 'Ason', 26, 'sdfsd', '2021-01-14 13:54:11+05:45', '2021-01-14 13:54:11+05:45', '2021-01-14 15:53:05.681756+05:45');
INSERT INTO public.products (productid, guid, productname, categoryid, brand, datecreated, datemodified, datedeleted) VALUES (75, '435aa5eb-8079-42d4-9f91-b06f84c1316c', 'Ason1', 26, 'sdfsd', '2021-01-14 13:55:23+05:45', '2021-01-14 13:55:23+05:45', '2021-01-14 15:53:06.613284+05:45');
INSERT INTO public.products (productid, guid, productname, categoryid, brand, datecreated, datemodified, datedeleted) VALUES (76, 'eb511f87-d546-40e6-8acc-2ca0846f5510', 'Ason2', 26, 'sdfsd', '2021-01-14 13:56:12+05:45', '2021-01-14 13:56:12+05:45', '2021-01-14 15:53:07.665075+05:45');
INSERT INTO public.products (productid, guid, productname, categoryid, brand, datecreated, datemodified, datedeleted) VALUES (77, 'b7d0557e-20c0-46a2-816f-4a4f6f55fc23', 'Ason3', 26, 'sdfsd', '2021-01-14 13:57:06+05:45', '2021-01-14 13:57:06+05:45', '2021-01-14 15:53:08.522907+05:45');
INSERT INTO public.products (productid, guid, productname, categoryid, brand, datecreated, datemodified, datedeleted) VALUES (78, '2f86e78c-1ad3-4f48-b0e6-93bf2c208f17', 'Ason4', 26, 'sdfsd', '2021-01-14 13:57:32+05:45', '2021-01-14 13:57:32+05:45', '2021-01-14 15:53:09.502618+05:45');
INSERT INTO public.products (productid, guid, productname, categoryid, brand, datecreated, datemodified, datedeleted) VALUES (55, '5b010f87-b2a0-43a7-ae28-41f196acb761', 'finger', 21, 'Nestle', '2021-01-04 13:53:38+05:45', '2021-01-04 13:53:38+05:45', '2021-01-14 15:53:21.110216+05:45');
INSERT INTO public.products (productid, guid, productname, categoryid, brand, datecreated, datemodified, datedeleted) VALUES (30, 'bb4b60e1-1f12-443d-9cf4-90e91fd0108d', 'finger', 25, 'Cadbury', '2020-12-31 14:43:12+05:45', '2020-12-31 14:43:12+05:45', '2021-01-14 15:53:24.303577+05:45');
INSERT INTO public.products (productid, guid, productname, categoryid, brand, datecreated, datemodified, datedeleted) VALUES (73, '8e28a95c-9b07-4978-b40a-74da5b45c2fc', 'Silicon Warfer', 26, 'Rara', '2021-01-14 13:53:15+05:45', '2021-01-14 13:53:15+05:45', '2021-01-14 15:57:23.361806+05:45');
INSERT INTO public.products (productid, guid, productname, categoryid, brand, datecreated, datemodified, datedeleted) VALUES (53, 'a013174b-0f2b-4397-8002-a4ba28ce2977', 'Interior wall primer 20L', 22, 'Nestle', '2021-01-04 13:47:37+05:45', '2021-01-04 13:47:37+05:45', '2021-01-14 15:57:58.99581+05:45');
INSERT INTO public.products (productid, guid, productname, categoryid, brand, datecreated, datemodified, datedeleted) VALUES (58, 'ed880561-bd56-47ca-8440-1a8cc76616cd', 'Interior wall primer 20L', 22, 'Lotte', '2021-01-04 14:00:45+05:45', '2021-01-04 14:00:45+05:45', '2021-01-14 15:58:01.099889+05:45');
INSERT INTO public.products (productid, guid, productname, categoryid, brand, datecreated, datemodified, datedeleted) VALUES (68, '2e7a8489-28ef-4f62-b531-eadd6819e99a', 'Interior wall primer 20gf', 21, 'sdfsd', '2021-01-13 14:09:24+05:45', '2021-01-13 14:09:22+05:45', '2021-01-14 15:58:02.610633+05:45');
INSERT INTO public.products (productid, guid, productname, categoryid, brand, datecreated, datemodified, datedeleted) VALUES (63, '5e702d36-1944-4622-ab8c-472c72a19c12', 'Master in It', 22, 'Islington', '2021-01-04 17:41:46+05:45', '2021-01-04 17:41:46+05:45', '2021-01-14 15:58:28.238611+05:45');
INSERT INTO public.products (productid, guid, productname, categoryid, brand, datecreated, datemodified, datedeleted) VALUES (79, '594e5751-a5ee-49f2-ba11-d86b9fd6c59e', 'RaRa Chaomindsfs', 22, 'RaRa', '2021-01-30 21:20:13+05:45', '2021-01-30 21:20:13+05:45', NULL);


--
-- TOC entry 2981 (class 0 OID 100240)
-- Dependencies: 235
-- Data for Name: stock; Type: TABLE DATA; Schema: public; Owner: postgres
--

INSERT INTO public.stock (stockid, guid, productid, productdetailid, quantity, unit, datecreated, datemodified, datedeleted, sellingprice, marketprice, soldquantity) VALUES (47, 'f6b3818a-74cf-4574-a603-76b96d605df0', 20, 47, 5000, 'packet', '2021-01-26 20:04:03.23676+05:45', NULL, NULL, 55, 65, NULL);
INSERT INTO public.stock (stockid, guid, productid, productdetailid, quantity, unit, datecreated, datemodified, datedeleted, sellingprice, marketprice, soldquantity) VALUES (51, 'a752c0de-a0ef-427e-90b4-d07ba47aff7b', 60, 65, 13, 'piece', '2021-01-27 21:56:04.269198+05:45', NULL, NULL, 130, 140, NULL);
INSERT INTO public.stock (stockid, guid, productid, productdetailid, quantity, unit, datecreated, datemodified, datedeleted, sellingprice, marketprice, soldquantity) VALUES (52, '7acda144-c815-4bc5-ba38-aeb71c5d8371', 24, 59, 400, 'pcs', '2021-01-28 09:10:58.035293+05:45', NULL, NULL, 30, 35, NULL);
INSERT INTO public.stock (stockid, guid, productid, productdetailid, quantity, unit, datecreated, datemodified, datedeleted, sellingprice, marketprice, soldquantity) VALUES (48, '5273bb50-894f-49ef-8acb-b2faf88d54a7', 20, NULL, 5, '1kg', '2021-01-27 20:27:31.812346+05:45', NULL, '2021-01-28 10:43:42.364222+05:45', 1000, 1200, NULL);
INSERT INTO public.stock (stockid, guid, productid, productdetailid, quantity, unit, datecreated, datemodified, datedeleted, sellingprice, marketprice, soldquantity) VALUES (49, '1311e9b8-9328-44bf-bb3e-fde63faf8b24', 20, NULL, 5, '1kg', '2021-01-27 20:40:29.419121+05:45', NULL, '2021-01-28 10:43:42.364222+05:45', 1000, 1200, NULL);
INSERT INTO public.stock (stockid, guid, productid, productdetailid, quantity, unit, datecreated, datemodified, datedeleted, sellingprice, marketprice, soldquantity) VALUES (50, '8db41d65-b848-4741-b06b-75aae053e894', 20, NULL, 5, '1kg', '2021-01-27 20:44:15.978677+05:45', NULL, '2021-01-28 10:43:42.364222+05:45', 1000, 1200, NULL);
INSERT INTO public.stock (stockid, guid, productid, productdetailid, quantity, unit, datecreated, datemodified, datedeleted, sellingprice, marketprice, soldquantity) VALUES (46, 'c5ade03f-058e-4133-973d-37d1bda7aca6', 20, 44, 39, 'piece', '2021-01-26 20:03:32.50072+05:45', '2021-01-30 12:26:11.304499+05:45', NULL, 6, 8, 23);
INSERT INTO public.stock (stockid, guid, productid, productdetailid, quantity, unit, datecreated, datemodified, datedeleted, sellingprice, marketprice, soldquantity) VALUES (45, '4b1b73b8-b8ef-4348-ae99-a6b9d4c5c22e', 20, 46, 4790, 'packet', '2021-01-26 20:03:11.012326+05:45', NULL, NULL, 120, 15, 210);
INSERT INTO public.stock (stockid, guid, productid, productdetailid, quantity, unit, datecreated, datemodified, datedeleted, sellingprice, marketprice, soldquantity) VALUES (44, '7a4b7463-950f-42c4-871b-54ac6f74e921', 23, 58, 353, 'packet', '2021-01-26 20:00:10.103819+05:45', NULL, NULL, 4, 5, 47);
INSERT INTO public.stock (stockid, guid, productid, productdetailid, quantity, unit, datecreated, datemodified, datedeleted, sellingprice, marketprice, soldquantity) VALUES (43, 'd88cadf1-df09-462a-b55d-b44bc5773024', 65, 69, 565, 'packet', '2021-01-26 19:57:39.937027+05:45', '2021-01-26 19:57:58.718955+05:45', NULL, 15, 20, 35);


--
-- TOC entry 2977 (class 0 OID 75431)
-- Dependencies: 231
-- Data for Name: suppliers; Type: TABLE DATA; Schema: public; Owner: postgres
--

INSERT INTO public.suppliers (supplierid, guid, companyname, firstname, lastname, phone, email, code, address, city, country, state, vatno, datecreated, datemodified, datedeleted) VALUES (19, '6b91d1dc-5fd3-473f-9cfe-ac4a3e0763ea', 'RARA', 'Rajendra', 'Rajbhandari', '9851053513', 'rajendraCo@gmail.com', '1', 'Jagati', 'Bhaktapur', 'Nepal', NULL, '9332892', '2020-12-23 15:31:29.292881+05:45', NULL, NULL);
INSERT INTO public.suppliers (supplierid, guid, companyname, firstname, lastname, phone, email, code, address, city, country, state, vatno, datecreated, datemodified, datedeleted) VALUES (20, 'd23380f7-50d6-4315-886a-a9a6e4c5e45f', 'RARA', 'Rajiv', 'Rajbhandari', '9851053513', 'rajendraCo@gmail.com', '1', 'Jagati', 'Bhaktapur', 'Nepal', NULL, '9332892', '2020-12-23 15:31:29.292881+05:45', NULL, NULL);
INSERT INTO public.suppliers (supplierid, guid, companyname, firstname, lastname, phone, email, code, address, city, country, state, vatno, datecreated, datemodified, datedeleted) VALUES (22, 'a5475799-4565-4185-b912-e86a831ab40f', 'Read', 'Tarawer', 'Anty', '456463524', 'Rsfdfadv@gmail.com', '23', 'Lubhoo', 'Kathmadu', 'Nepal', NULL, '345645763', '2020-12-23 15:31:29.292881+05:45', NULL, NULL);
INSERT INTO public.suppliers (supplierid, guid, companyname, firstname, lastname, phone, email, code, address, city, country, state, vatno, datecreated, datemodified, datedeleted) VALUES (23, '04fd52bb-1a18-46c2-953a-d75df28e36d3', 'Bishal Group', 'Shiva', 'Panday', '34524122', 'BishalGroup@gmail.com', '234', 'Nakipot', 'Kathmadu', 'Nepal', NULL, '353', '2020-12-23 15:31:29.292881+05:45', NULL, NULL);
INSERT INTO public.suppliers (supplierid, guid, companyname, firstname, lastname, phone, email, code, address, city, country, state, vatno, datecreated, datemodified, datedeleted) VALUES (26, '6f0713b9-6578-49f7-9a6e-fdf34963f5c5', 'RARARA', 'Rajendra', 'Rajbhandari', '9851053513', 'rajendraCo@gmail.com', '1', 'Jagati', 'Bhaktapur', 'Nepal', NULL, '9332892', '2021-01-18 20:57:09+05:45', '2021-01-18 20:57:03+05:45', '2021-01-18 20:58:56.346157+05:45');
INSERT INTO public.suppliers (supplierid, guid, companyname, firstname, lastname, phone, email, code, address, city, country, state, vatno, datecreated, datemodified, datedeleted) VALUES (27, 'efff24d2-3bf5-4a39-b292-7028679f3f9e', 'RARARA', 'Rajendra', 'Rajbhandari', '9851053513', 'rajendraCo@gmail.com', '1', 'Jagati', 'Bhaktapur', 'Nepal', NULL, '9332892', '2021-01-18 21:01:16+05:45', '2021-01-18 21:01:13+05:45', '2021-01-18 21:05:38.866325+05:45');
INSERT INTO public.suppliers (supplierid, guid, companyname, firstname, lastname, phone, email, code, address, city, country, state, vatno, datecreated, datemodified, datedeleted) VALUES (21, 'a046d4f1-a1b8-4d6c-a6ab-53be3899f19d', 'Read', 'Tara', 'Anty', '456463524', 'Rsfdfadv@gmail.com', '23', 'Lubhoo', 'Kathmadu', 'Nepal', NULL, '345645763', '2020-12-23 15:31:29.292881+05:45', NULL, '2021-01-18 21:05:47.952394+05:45');
INSERT INTO public.suppliers (supplierid, guid, companyname, firstname, lastname, phone, email, code, address, city, country, state, vatno, datecreated, datemodified, datedeleted) VALUES (28, '20395427-53ad-48a3-a56c-0d060af2be7f', 'dsfsf', 'sdfsdf', 'sdfsdf', 'sdfsdf', 'sdfsdf', 'sdfsd', 'sdfsdf', 'sdfsdf', 'dsfd', 23, 'sdfsdf', '2021-01-18 21:35:53+05:45', '2021-01-18 21:35:53+05:45', '2021-01-18 21:36:04.831783+05:45');
INSERT INTO public.suppliers (supplierid, guid, companyname, firstname, lastname, phone, email, code, address, city, country, state, vatno, datecreated, datemodified, datedeleted) VALUES (29, 'cecb1905-ad28-49ec-a31c-f4790e66e467', 'dsfsf', 'sdfsdf', 'sdfsdf', 'sdfsdf', 'sdfsdf', 'sdfsd', 'sdfsdf', 'sdfsdf', 'dsfd', NULL, 'sdfsdf', '2021-01-18 21:39:51+05:45', '2021-01-18 21:39:51+05:45', '2021-01-18 21:40:08.391687+05:45');
INSERT INTO public.suppliers (supplierid, guid, companyname, firstname, lastname, phone, email, code, address, city, country, state, vatno, datecreated, datemodified, datedeleted) VALUES (30, '17a841c5-70ad-40bb-b810-5d6eb78646a5', 'sdfdsf', 'sdfsdf', 'sdfsd', 'sdfsdf', '', '', '', '', NULL, NULL, '', '2021-01-18 21:40:17+05:45', '2021-01-18 21:40:17+05:45', '2021-01-18 21:40:32.029502+05:45');


--
-- TOC entry 3009 (class 0 OID 0)
-- Dependencies: 222
-- Name: appusers_userid_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.appusers_userid_seq', 3, true);


--
-- TOC entry 3010 (class 0 OID 0)
-- Dependencies: 238
-- Name: bill_billid_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.bill_billid_seq', 52, true);


--
-- TOC entry 3011 (class 0 OID 0)
-- Dependencies: 244
-- Name: billdetail_billdetailid_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.billdetail_billdetailid_seq', 69, true);


--
-- TOC entry 3012 (class 0 OID 0)
-- Dependencies: 228
-- Name: category_categoryid_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.category_categoryid_seq', 40, true);


--
-- TOC entry 3013 (class 0 OID 0)
-- Dependencies: 242
-- Name: customer_customerid_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.customer_customerid_seq', 4, true);


--
-- TOC entry 3014 (class 0 OID 0)
-- Dependencies: 236
-- Name: customercategory_customercategoryid_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.customercategory_customercategoryid_seq', 10, true);


--
-- TOC entry 3015 (class 0 OID 0)
-- Dependencies: 240
-- Name: paymentmethod_paymentmethodid_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.paymentmethod_paymentmethodid_seq', 4, true);


--
-- TOC entry 3016 (class 0 OID 0)
-- Dependencies: 226
-- Name: productdetail_productdetailid_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.productdetail_productdetailid_seq', 71, true);


--
-- TOC entry 3017 (class 0 OID 0)
-- Dependencies: 224
-- Name: products_productid_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.products_productid_seq', 79, true);


--
-- TOC entry 3018 (class 0 OID 0)
-- Dependencies: 234
-- Name: stock_stockid_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.stock_stockid_seq', 52, true);


--
-- TOC entry 3019 (class 0 OID 0)
-- Dependencies: 232
-- Name: stockin_stockinid_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.stockin_stockinid_seq', 134, true);


--
-- TOC entry 3020 (class 0 OID 0)
-- Dependencies: 230
-- Name: suppliers_supplierid_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.suppliers_supplierid_seq', 30, true);


--
-- TOC entry 2821 (class 2606 OID 67219)
-- Name: appusers appusers_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.appusers
    ADD CONSTRAINT appusers_pkey PRIMARY KEY (userid);


--
-- TOC entry 2835 (class 2606 OID 165538)
-- Name: bill bill_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.bill
    ADD CONSTRAINT bill_pkey PRIMARY KEY (billid);


--
-- TOC entry 2841 (class 2606 OID 165574)
-- Name: billdetail billdetail_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.billdetail
    ADD CONSTRAINT billdetail_pkey PRIMARY KEY (billdetailid);


--
-- TOC entry 2827 (class 2606 OID 75428)
-- Name: category category_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.category
    ADD CONSTRAINT category_pkey PRIMARY KEY (categoryid);


--
-- TOC entry 2839 (class 2606 OID 165564)
-- Name: customer customer_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.customer
    ADD CONSTRAINT customer_pkey PRIMARY KEY (customerid);


--
-- TOC entry 2837 (class 2606 OID 165551)
-- Name: paymentmethod paymentmethod_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.paymentmethod
    ADD CONSTRAINT paymentmethod_pkey PRIMARY KEY (paymentmethodid);


--
-- TOC entry 2825 (class 2606 OID 75416)
-- Name: productdetail productdetail_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.productdetail
    ADD CONSTRAINT productdetail_pkey PRIMARY KEY (productdetailid);


--
-- TOC entry 2823 (class 2606 OID 75402)
-- Name: products products_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.products
    ADD CONSTRAINT products_pkey PRIMARY KEY (productid);


--
-- TOC entry 2833 (class 2606 OID 100249)
-- Name: stock stock_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.stock
    ADD CONSTRAINT stock_pkey PRIMARY KEY (stockid);


--
-- TOC entry 2831 (class 2606 OID 99980)
-- Name: productentry stockin_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.productentry
    ADD CONSTRAINT stockin_pkey PRIMARY KEY (productentryid);


--
-- TOC entry 2829 (class 2606 OID 75440)
-- Name: suppliers suppliers_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.suppliers
    ADD CONSTRAINT suppliers_pkey PRIMARY KEY (supplierid);


-- Completed on 2021-01-31 14:18:18

--
-- PostgreSQL database dump complete
--

