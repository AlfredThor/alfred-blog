import axios from "axios";
import { ElMessage } from "element-plus";


const NETWORK_ERROR = "网络请求异常，请稍后重试....."


const apiClient = axios.create({
    // baseURL: "https://server.thornasa.com:7001", //测试环境
    baseURL: "http://127.0.0.1:8002", //开发环境
    timeout: 8000,
})


//请求之前
apiClient.interceptors.request.use((request) => {
    return request
})


// 响应拦截器
apiClient.interceptors.response.use(
    (response) => {
        const data = response?.data;

        if (response.request.responseType === 'blob') {
            return response;
        }

        // 先判断 data 是否存在
        if (data && data.code === 200) {
            return data;
        } else {
            ElMessage.error(data?.message || NETWORK_ERROR);
            return Promise.reject(data);
        }
    },
    (error) => {
        const { response } = error;

        if (response) {
            const status = response.status;

            // 如果是 422，提取所有 msg 并显示
            if (status === 422) {
                const detailList = response.data.detail;
                if (Array.isArray(detailList)) {
                    detailList.forEach((err) => {
                        let msg = err.msg || '';
                        if (msg.includes(',')) {
                            // 过滤掉前面类似 "body: Value error," 的部分，只显示后面的文字
                            msg = msg.split(',').slice(1).join(',').trim();
                        }
                        const field = Array.isArray(err.loc) ? err.loc.join('.') : '字段';
                        ElMessage.error(`${msg}`);
                    });
                } else {
                    ElMessage.error(`请求格式错误: ${JSON.stringify(response.data)}`);
                }
            } else {
                // 其它错误状态码
                const detail =
                    response.data?.detail || response.data?.message || NETWORK_ERROR;

                switch (status) {
                    case 400:
                        ElMessage.error(`请求参数错误：${detail}`);
                        break;
                    case 401:
                        ElMessage.error("未授权，请重新登录");
                        break;
                    case 403:
                        ElMessage.error("没有权限访问该资源");
                        break;
                    case 404:
                        ElMessage.error("请求资源不存在");
                        break;
                    case 405:
                        ElMessage.error(`请求方法错误：${detail}`);
                        break;
                    case 500:
                        ElMessage.error("服务器内部错误");
                        break;
                    default:
                        ElMessage.error(`请求失败：${detail}`);
                }
            }
        } else {
            if (error.code === "ECONNABORTED") {
                ElMessage.error("请求超时，请稍后重试");
            } else {
                ElMessage.error(error.message || NETWORK_ERROR);
            }
        }

        return Promise.reject(error);
    }
);

export default apiClient;