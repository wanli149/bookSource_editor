import axios from "axios";

const SECOND = 1000;

const APIExceptionHandler = (error) => {
  // If this is a network error or the backend is not available, don't show the error message
  // but allow the application to continue working
  if (error.code === 'ECONNABORTED' || error.message.includes('Network Error')) {
    // Store the failure in localStorage
    localStorage.setItem('backendCheck', 'failed');
    // Return a resolved promise so the application can continue
    return Promise.resolve({ data: { isSuccess: true, data: [] } });
  }
  
  ElMessage({
    message:
      "请求发生了错误，请检查你的后端地址，填写是否正确，或者 阅读APP\n确认开启web服务",
    type: "error",
  });
  // Store the failure in localStorage
  localStorage.setItem('backendCheck', 'failed');
  // Return a resolved promise with empty data instead of throwing error
  return Promise.resolve({ data: { isSuccess: true, data: [] } });
};

const ajax = axios.create({
  baseURL: import.meta.env.VITE_API || location.origin,
  timeout: 5 * SECOND,
});

ajax.interceptors.response.use(
  (response) => response, 
  APIExceptionHandler
);

export default ajax;