class SEARCH {
    constructor(){
        document.addEventListener("DOMContentLoaded",()=>{
            this.searchbtn = document.querySelector(".header__searchbtn");
            this.searchbar = document.querySelector(".searchBar");
            this.searchinput = document.querySelector("#searchInput");
            this.saerchclose = document.querySelector("#searchclose");
            this.init();
        });

    }

    init(){
        this.searchbtn.addEventListener("click",(event)=>{
            this.searchbar.style.visibility = 'visible';
            this.searchbar.classList.add("open");
            this.setAttribute('area-expanded','true');
            this.searchinput.focus();

        });
        this.saerchclose.addEventListener("click",()=>{
            this.searchbar.style.visibility = 'hidden';
            this.searchbar.classList.remove("open");
            this.setAttribute('area-expanded','false');
        });
    }
}

const search = new SEARCH();