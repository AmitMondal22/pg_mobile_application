import axios from 'axios';
import { useAuthUtils } from './authUtils'; 
import useError from './usedError';
import { address } from './routes';

function useAuthApi() {
    const { handelError } = useError();
    const { logoutAndRedirect } = useAuthUtils();

    const apiLogin = async (username, password) => {
        try {
            const response = await axios.post(address.LOGIN, { username, password });
            console.log(">>>>>>>>::", response.status);
            
            if (response.status !== 200) {
                if (response.status === 401) {
                    console.log('Unauthorized access - logging out');
                    await logoutAndRedirect();
                    return { status: false, error: "Unauthorized access - logging out" };
                }
                await handelError(response.status);
                return { status: false, error: "Request failed" };
            }
            return response.data;
        } catch (error) {
            console.log("><><><<<>>>>",error.response);
            if (error.response) {
                console.log("Axios error status:", error.response.status);

                if (error.response.status === 401) {
                    console.log('Unauthorized access - logging out');
                    await logoutAndRedirect();
                    return { status: false, error: "Unauthorized access - logging out" };
                }

                await handelError(error.response.status);
                return { status: false, error: "Request failed" };
            } else {
                console.error("Unexpected error:", error);
                await handelError(error);
                return { status: false, error: "Unexpected error occurred" };
            }
        }
    };

    return { apiLogin, logoutAndRedirect };
}

export default useAuthApi;
