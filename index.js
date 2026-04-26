import{a as p,S as d,i}from"./assets/vendor-D1AWmRWP.js";(function(){const r=document.createElement("link").relList;if(r&&r.supports&&r.supports("modulepreload"))return;for(const e of document.querySelectorAll('link[rel="modulepreload"]'))a(e);new MutationObserver(e=>{for(const t of e)if(t.type==="childList")for(const n of t.addedNodes)n.tagName==="LINK"&&n.rel==="modulepreload"&&a(n)}).observe(document,{childList:!0,subtree:!0});function o(e){const t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin==="use-credentials"?t.credentials="include":e.crossOrigin==="anonymous"?t.credentials="omit":t.credentials="same-origin",t}function a(e){if(e.ep)return;e.ep=!0;const t=o(e);fetch(e.href,t)}})();const m="https://pixabay.com/api/",g="55604014-8dd2845cb4f0c2c876bab87c6";function y(s){return p.get(m,{params:{key:g,q:s,image_type:"photo",orientation:"horizontal",safesearch:!0}}).then(r=>r.data)}const l=document.querySelector(".gallery"),c=document.querySelector(".loader"),h=new d(".gallery a",{captionsData:"alt",captionDelay:250});function b(s){const r=s.map(({webformatURL:o,largeImageURL:a,tags:e,likes:t,views:n,comments:u,downloads:f})=>`
      <li class="gallery-item">
        <a class="gallery-link" href="${a}">
          <img
            class="gallery-image"
            src="${o}"
            alt="${e}"
            loading="lazy"
          />
        </a>
        <ul class="gallery-info">
          <li><span class="info-label">Likes</span><span class="info-value">${t}</span></li>
          <li><span class="info-label">Views</span><span class="info-value">${n}</span></li>
          <li><span class="info-label">Comments</span><span class="info-value">${u}</span></li>
          <li><span class="info-label">Downloads</span><span class="info-value">${f}</span></li>
        </ul>
      </li>
    `).join("");l.insertAdjacentHTML("beforeend",r),h.refresh()}function L(){l.innerHTML=""}function S(){c.classList.remove("is-hidden")}function v(){c.classList.add("is-hidden")}const q=document.querySelector(".form");q.addEventListener("submit",w);function w(s){s.preventDefault();const r=s.currentTarget,o=r.elements["search-text"].value.trim();if(o===""){i.warning({message:"Please enter a search query!",position:"topRight"});return}L(),S(),y(o).then(a=>{if(a.hits.length===0){i.error({message:"Sorry, there are no images matching your search query. Please try again!",position:"topRight",backgroundColor:"#EF4040",messageColor:"#FFFFFF"});return}b(a.hits)}).catch(()=>{i.error({message:"Something went wrong. Please try again later!",position:"topRight"})}).finally(()=>{v(),r.reset()})}
//# sourceMappingURL=index.js.map
