import axios from 'axios';

axios.defaults.baseURL = 'https://api.unsplash.com';

const refs = {
  loader: document.querySelector('.js-loader'),
};

export const fetchPhotosByQuery = q => {
  const axiosParams = {
    query: q,
    color: 'black_and_white',
    orientation: 'portrait',
    per_page: 20,
    client_id: 'oKmMV-eTTiKSUwn40A4zcKe6PKNHhvUpZoYN_vxK418',
  };

  return axios.get('/search/photos', { params: axiosParams }).finally(() => {
    refs.loader.classList.remove('is-active');
  });
};
