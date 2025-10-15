import axios from "axios";

const baseUrl = "/apps";

//endpoint : get /apps
function getAll() {
        const request = axios.get(baseUrl);
        return request.then((res) => res.data);
}

//expected from backend to return object containing apps:Array of applications in the requested page and totalPages
//endpoint : get /apps?page=&limit
function getPage(page, limit) {
        // const request = axios.get(`${baseUrl}?page=${page}&limit=${limit}`);
        const request = axios.get(`${baseUrl}${page}`);
        return request.then((res) => {
                return { apps: res.data, totalPages: 8 };
        });
}

// function getPagesNum(limit) {
//         // const request = axios.get(`${baseUrl}/pages/count`);
//         // return request.then((res) => res.data);
//
//         return Promise.resolve({ count: 8 });
// }
//

//endpoint : post /apps {application}
function createApp(application) {
        // const request = axios.post(`baseUrl`, application);
        // return request.then((res) => res.data);
        application.id = "1231231asdlfkj";
        return Promise.resolve(application);
}

//endpiont : get /apps/count
function getAppsNum() {
        // const request = axios.get(`${baseUrl}/count`);
        // return request.then((res) => res.data);
        return Promise.resolve(20);
}

//expected from backend to return object containing apps:Array of applications in the requested (query and page) and totalPages
//endpiont : get /apps?query=&status=&page=&limit=
function search(query, status, page, limit) {
        // const request = axios.get(`${baseUrl}?query=${query}&status=${status}&page=${page}&limit=${limit}`)
        // return request.then(res=>res.data);

        return Promise.resolve();
}
//endpoint : put /apps/{id}
function updateApp(id, newApp) {
        // const request = axios.put(`${baseUrl}/${id}`,newApp);
        // return request.then(res=>res.data);
        return Promise.resolve();
}

//endpoint : delete /apps/{id}
function deleteApp(id) {
        //const request = axios.delete(`${baseUrl}/${id}`);
        //return request.then(res=>res.data);
        return Promise.resolve();
}

export default {
        getAll,
        getPage,
        createApp,
        getAppsNum,
        search,
        updateApp,
        deleteApp,
};
