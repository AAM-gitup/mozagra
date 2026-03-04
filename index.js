
const params = new URLSearchParams(window.location.search);

const lf = params.get("lf");

function Handel() {
    if (lf && lf != "null") {

        if (lf == "Credits") {
            window.location.href = "Data/Credits.html";
            return
        }
        if (lf == "watch") {
            VideoId = params.get("vid");
            window.location.href = "Data/Watch.html?VideoId=" + VideoId;
            return
        }
        if (lf == "get") {
            window.location.href = "Data/get.html"
        }
    
    }
}
Handel();

