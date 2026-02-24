// Boolean flag to simulate success or failure
const isSuccess = true; // Change to false to test rejection

// Function returning a Promise
function fetchUsers() {
    return new Promise((resolve, reject) => {

        setTimeout(() => {

            if (isSuccess) {
                const users = [
                    { id: 1, name: "Ali Khan", email: "ali@example.com" },
                    { id: 2, name: "Sara Ahmed", email: "sara@example.com" },
                    { id: 3, name: "Usman Tariq", email: "usman@example.com" }
                ];
                resolve(users);
            } else {
                reject("Failed to load user data.");
            }

        }, 3000); // 3 seconds delay
    });
}

const loadBtn = document.getElementById("loadBtn");
const outputDiv = document.getElementById("output");

loadBtn.addEventListener("click", () => {

    outputDiv.innerHTML = `<p class="loading">Loading users... Please wait.</p>`;

    fetchUsers()
        .then(users => {

            let userHTML = "";

            users.forEach(user => {
                userHTML += `
                    <div class="user-card">
                        <p><strong>ID:</strong> ${user.id}</p>
                        <p><strong>Name:</strong> ${user.name}</p>
                        <p><strong>Email:</strong> ${user.email}</p>
                    </div>
                `;
            });

            outputDiv.innerHTML = userHTML;
        })
        .catch(error => {
            outputDiv.innerHTML = `<p class="error">${error}</p>`;
        });
});