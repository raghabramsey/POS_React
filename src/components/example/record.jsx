import React from "react";
import ReactDOM from "react-dom";
import ReactMediaRecorder from "./ReactMediaRecorder";

import "./styles.css";

const mediaRecorderOptions = {
  mimeType: "video/webm;codecs=h264"
};

function renderVideo({ status, startRecording, stopRecording, mediaBlob }) {
  return (
    <div>
      <p>{status}</p>
      <button onClick={startRecording}>Start Recording</button>
      <button onClick={stopRecording}>Stop Recording</button>
      <video src={mediaBlob} controls />
    </div>
  );
}

export function Record() {
  return (
    <ReactMediaRecorder
      video
      mediaRecorderOptions={mediaRecorderOptions}
      render={renderVideo}
    />
  );
}


