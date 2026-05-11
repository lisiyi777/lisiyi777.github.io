(function(){
  const emailLink = document.getElementById("email-link");
  if(emailLink){
    const user = emailLink.dataset.user;
    const domain = emailLink.dataset.domain;
    if(user && domain){
      emailLink.href = `mailto:${user}@${domain}`;
    }
  }
})();
