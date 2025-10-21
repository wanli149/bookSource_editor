import ajax from "./axios.js";

const isBookSource = /bookSource/i.test(location.href);
const { hostname, port } = new URL(import.meta.env.VITE_API || location.href);

// Http
const getSources = () => {
  if (localStorage.getItem('backendCheck') === 'failed') {
    // Return a resolved promise with empty data if we know the backend is unavailable
    return Promise.resolve({ data: { isSuccess: true, data: [] } });
  }
  
  return isBookSource ? ajax.get("getBookSources") : ajax.get("getRssSources")
    .catch(error => {
      // Mark backend as unavailable
      localStorage.setItem('backendCheck', 'failed');
      // Return empty data instead of throwing error
      return { data: { isSuccess: true, data: [] } };
    });
};

const saveSource = (data) => {
  if (localStorage.getItem('backendCheck') === 'failed') {
    ElMessage({
      message: "后端服务不可用，无法保存到 Legado 应用",
      type: "warning",
    });
    return Promise.resolve({ data: { isSuccess: true } });
  }
  
  return (isBookSource
    ? ajax.post("saveBookSource", data)
    : ajax.post("saveRssSource", data))
    .catch(error => {
      ElMessage({
        message: "保存失败，请检查后端服务是否可用",
        type: "error",
      });
      return { data: { isSuccess: false, errorMsg: "后端服务不可用" } };
    });
};

const saveSources = (data) => {
  if (localStorage.getItem('backendCheck') === 'failed') {
    ElMessage({
      message: "后端服务不可用，无法保存到 Legado 应用",
      type: "warning",
    });
    return Promise.resolve({ data: { isSuccess: true } });
  }
  
  return (isBookSource
    ? ajax.post("saveBookSources", data)
    : ajax.post("saveRssSources", data))
    .catch(error => {
      ElMessage({
        message: "批量保存失败，请检查后端服务是否可用",
        type: "error",
      });
      return { data: { isSuccess: false, errorMsg: "后端服务不可用" } };
    });
};

const deleteSource = (data) => {
  if (localStorage.getItem('backendCheck') === 'failed') {
    ElMessage({
      message: "后端服务不可用，无法从 Legado 应用删除",
      type: "warning",
    });
    return Promise.resolve({ data: { isSuccess: true } });
  }
  
  return (isBookSource
    ? ajax.post("deleteBookSources", data)
    : ajax.post("deleteRssSources", data))
    .catch(error => {
      ElMessage({
        message: "删除失败，请检查后端服务是否可用",
        type: "error",
      });
      return { data: { isSuccess: false, errorMsg: "后端服务不可用" } };
    });
};

const debug = (sourceUrl, searchKey, onReceive, onFinish) => {
  if (localStorage.getItem('backendCheck') === 'failed') {
    ElMessage({
      message: "后端服务不可用，无法进行调试",
      type: "warning",
    });
    onFinish();
    return;
  }
  
  // webSocket
  const url = `ws://${hostname}:${Number(port) + 1}/${
    isBookSource ? "bookSource" : "rssSource"
  }Debug`;

  try {
    const socket = new WebSocket(url);

    socket.onopen = () => {
      socket.send(`{"tag":"${sourceUrl}", "key":"${searchKey}"}`);
    };
    socket.onmessage = ({ data }) => onReceive(data);

    socket.onclose = () => {
      ElMessage({
        message: "调试已关闭！",
        type: "info",
      });
      onFinish();
    };
    
    socket.onerror = () => {
      ElMessage({
        message: "调试连接失败，请检查后端服务是否可用",
        type: "error",
      });
      onFinish();
    };
  } catch (error) {
    ElMessage({
      message: "调试连接失败，请检查后端服务是否可用",
      type: "error",
    });
    onFinish();
  }
};

export default {
  getSources,
  saveSources,
  saveSource,
  deleteSource,
  debug,
};