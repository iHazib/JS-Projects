const input = document.querySelector('#requestUrl');
const btn = document.querySelector('#fetchBtn');
const f = document.querySelector('#followers');
const p = document.querySelector('#picture');
const u = document.querySelector('#username');

btn.addEventListener("click", () => {
  const url = `https://api.github.com/users/${input.value}`;
  if (!url) {
    alert("Please enter a valid GitHub API URL");
    return;
  }

  const xhr = new XMLHttpRequest();
  xhr.open('GET', url);
  
  xhr.onreadystatechange = function() {
    if (xhr.readyState === 4 && xhr.status === 200) {
      const Data = JSON.parse(this.responseText);

      f.innerText = Data.followers;
      u.innerText = Data.login;
      p.src = Data.avatar_url;
    }
  };

  xhr.send();
});
