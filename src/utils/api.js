export async function apiFetch(url, options = {}, navigate) {
    const token = localStorage.getItem("token");

    const response = await fetch(url, {
        ...options,
        headers: {
            ...(options.headers || {}),
            Authorization: token ? `Bearer ${token}` : "",
        },
    });

    const result = await response.json();
    if (response.status === 401 || result.message === "Invalid token" || result.message === "jwt expired") {
        localStorage.removeItem("token");
        localStorage.removeItem("user");

        navigate("/login");
        return null;
    }

    return { response, result };
}