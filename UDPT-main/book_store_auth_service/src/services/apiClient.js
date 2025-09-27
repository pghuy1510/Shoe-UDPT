import axios from "axios";

const apiHosts = {
  auth: ["/api/user"], // dùng proxy, không cần host:port
  order: ["/api/order"],
};

async function requestWithFailover(service, endpoint, options = {}) {
  for (let baseUrl of apiHosts[service]) {
    try {
      const res = await axios({
        url: `${baseUrl}${endpoint}`, 
        ...options,
        timeout: 2000,
      });
      return res.data;
    } catch (err) {
      console.warn(
        `${service}-service tại ${baseUrl} lỗi, thử endpoint khác...`
      );
    }
  }
  throw new Error(`Không thể kết nối tới ${service}-service`);
}

export default requestWithFailover;
