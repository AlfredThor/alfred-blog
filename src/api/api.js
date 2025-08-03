import apiClient from "./request.js";


export const ApiOptions = {
    //主页
    index: {
        index: apiClient.defaults.baseURL + '/index',
    },
    chat: {
        list: apiClient.defaults.baseURL + '/chat/list'
    },
    auth: {
        auth_list: apiClient.defaults.baseURL + '/auth/list',
        auth_add: apiClient.defaults.baseURL + '/auth/add',
    },
    terminus: {
        terminus_list: apiClient.defaults.baseURL + '/terminus/list',
        terminus_add: apiClient.defaults.baseURL + '/terminus/add',
    },
}


export default ApiOptions;