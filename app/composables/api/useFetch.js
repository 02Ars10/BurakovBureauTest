const handleUnauthorized = (payload) => {
    const code = payload?.code;
    if (Number(code) !== 401) return;
 
    if (import.meta.client) {
       const authStore = useAuth();
       authStore.setOpen();
       return;
    }
 
    const openAuth = useState('openAuthOnLoad', () => false);
    openAuth.value = true;
 };
 
 export const useApiFetch = async (url, options = {}) => {
   const config = useRuntimeConfig();
   const prefix = config.public.apiPrefix || '';
    const userOnResponse = options?.onResponse;
    const userOnResponseError = options?.onResponseError;
 
    return useFetch(url, {
       baseURL: prefix,
       deep: false,
       ...options,
       onRequest({ request, options }) {},
       onRequestError({ request, options, error }) {},
       onResponse(ctx) {
          handleUnauthorized(ctx?.response?._data);
          if (userOnResponse) userOnResponse(ctx);
       },
       onResponseError(ctx) {
          if (userOnResponseError) userOnResponseError(ctx);
       },
    });
 };
 
 export const useApiAuthFetch = async (url, options = {}) => {
    const authStore = useAuth();
    const { authToken } = storeToRefs(authStore);
    const token = authToken.value;
 
    if (!token) return useApiFetch(url, options);
 
    const resolvedHeaders = {
       ...(options.headers || {}),
    };
    if (!resolvedHeaders.Authorization) {
       resolvedHeaders.Authorization = `Bearer ${token}`;
    }
 
    return useApiFetch(url, {
       ...options,
       headers: resolvedHeaders,
    });
 };
 
 export const useApi$fetch = async (url, options = {}) => {
   const config = useRuntimeConfig();
   const prefix = config.public.apiPrefix || '';
    const response = await $fetch(url, {
       baseURL: prefix,
       headers: {
          'Content-Type': 'text/plain;charset=UTF-8',
       },
       ...options,
       onRequest({ request, options }) {},
       onRequestError({ request, options, error }) {},
       onResponse({ request, response, options }) {},
       onResponseError({ request, response, options }) {},
    });
 
    handleUnauthorized(response);
    return response;
 };
 
 export const useApiAuth$fetch = async (url, options = {}) => {
    const authStore = useAuth();
    const { authToken } = storeToRefs(authStore);
    const token = authToken.value;
 
    if (!token) return useApi$fetch(url, options);
 
    const resolvedHeaders = {
       'Content-Type': 'text/plain;charset=UTF-8',
       ...(options.headers || {}),
    };
    if (!resolvedHeaders.Authorization) {
       resolvedHeaders.Authorization = `Bearer ${token}`;
    }
 
    const resolvedOptions = {
       ...options,
       headers: resolvedHeaders,
    };
 
    return useApi$fetch(url, resolvedOptions);
 };
 