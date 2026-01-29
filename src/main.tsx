import React from "react";
import ReactDOM from "react-dom/client";
import { Provider } from "react-redux";
import { store } from "./store";
import { App } from "./App";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { PostDetail } from "./PostDetail";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <Provider store={store}>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/posts" replace />} />
        <Route path="/posts" element={<App />} />
        {/* <Route path="/posts/:id" element={<PostDetail />} /> */}
      </Routes>
    </BrowserRouter>
  </Provider>,
);
