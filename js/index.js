const baseURL = 'http://localhost:3000'

$("#login").click(() => {
    const email = $("#email").val();
    const password = $("#password").val();
    const data = {
        email,
        password
    }
    console.log({ data });
    axios({
        method: 'post',
        url: `${baseURL}/auth/login`,
        data: data,
        headers: { 'Content-Type': 'application/json; charset=UTF-8' }
    }).then(function (response) {
        console.log({ response });
        const { message, data } = response.data
if (message === "login success") {
    localStorage.setItem('token', data.accessToken);
    window.location.href = 'chat.html';
} else {
    alert("Invalid email or password");
}

    }).catch(function (error) {
        console.log(error);
    });

})






