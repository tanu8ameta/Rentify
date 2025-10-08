var searchTypeBtn = document.querySelectorAll(".search-type-btn");

searchTypeBtn.forEach((search_btn) => {
search_btn.addEventListener("click",()=>{
  searchTypeBtn.forEach((btn) =>  {btn.classList.remove("active")})
    search_btn.classList.add("active");
})
});

document.addEventListener('DOMContentLoaded', () => {
  var tabsBtn = document.querySelectorAll(".feature-properties-menu-list button");

  tabsBtn.forEach((tab) => {
    tab.addEventListener("click", () => {
      // remove active from all buttons
      tabsBtn.forEach((btn) => btn.classList.remove("active"));
      // add active to clicked button
      tab.classList.add("active");

     
    });
  });
});
