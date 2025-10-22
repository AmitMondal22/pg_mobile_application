import { useAuthUtils } from './authUtils';

function useError() {
    const { logoutAndRedirect } = useAuthUtils();

    const handelError = async (error) => {
        let errorMessage;
        
        if (error.response) {
            switch (error.response.status) {
                case 400:
                    errorMessage = error.response.request.response;
                    break;
                case 401:
                    errorMessage = "Unauthorized access. Redirecting to login.";
                    await errot401();
                    break;
                case 404:
                    errorMessage = "Api Not Found";
                    break;
                case 422:
                    errorMessage = error.response.request.response;
                    break;
                case 500:
                    errorMessage = "Server error. Please try again later.";
                    break;
                default:
                    errorMessage = "An unexpected error occurred. Please try again later. " + error.message;
            }
        } else {
            errorMessage = "Network error or request issue: " + (error.message || "Unknown error");
        }
        
        console.log("<<<<<<<<<<<<<<<<<<<<<<<", errorMessage);
        return {
            success: false,
            error: errorMessage,
        };
    };

    const errot401 = async () => {
        await logoutAndRedirect();
    };

    return { errot401, handelError };
}

export default useError;
