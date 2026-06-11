const API =
"http://localhost:5000/api";

async function register(){

  const username =
  document.getElementById("username").value;

  const email =
  document.getElementById("email").value;

  const password =
  document.getElementById("password").value;

  const res = await fetch(
    `${API}/auth/register`,
    {
      method:"POST",
      headers:{
        "Content-Type":"application/json"
      },
      body:JSON.stringify({
        username,
        email,
        password
      })
    }
  );

  const data = await res.json();

  alert(data.message);
}

async function login(){

  const email =
  document.getElementById("loginEmail").value;

  const password =
  document.getElementById("loginPassword").value;

  const res = await fetch(
    `${API}/auth/login`,
    {
      method:"POST",
      headers:{
        "Content-Type":"application/json"
      },
      body:JSON.stringify({
        email,
        password
      })
    }
  );

  const data = await res.json();

  localStorage.setItem(
    "user",
    JSON.stringify(data.user)
  );

  alert("Login Success");
}

async function createPost(){

  const user =
    JSON.parse(
      localStorage.getItem("user")
    );

  const content =
    document.getElementById("content").value;

  await fetch(`${API}/posts`,{

    method:"POST",

    headers:{
      "Content-Type":"application/json"
    },

    body:JSON.stringify({
      userId:user._id,
      username:user.username,
      content
    })

  });

  loadPosts();
}

async function loadPosts(){

  const res =
    await fetch(`${API}/posts`);

  const posts =
    await res.json();

  let html="";

  posts.forEach(post=>{

    html += `
      <div class="post">
      <h3>${post.username}</h3>
      <p>${post.content}</p>
      <p>Likes:
      ${post.likes.length}</p>
      </div>
    `;

  });

  document.getElementById(
    "posts"
  ).innerHTML = html;
}

if(document.getElementById("posts")){
  loadPosts();
}