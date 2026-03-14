export const APIURL = "http://localhost:8081";
export function callApi(reqMethod, url , data , responseHandler){
    //reqMethod = {GET,POST,PUT,..}
    //responseHandler = wwhich is used to get a response
    let options;
    if(reqMethod == "GET" || reqMethod == "DELETE"){
        options = {method: reqMethod, headers: {'Content-Type':'application/json'}};
    }
    else{
        options = {method: reqMethod, headers: {'Content-Type':'application/json'}, body: data};
    }
    fetch(url,options)
        .then((response)=>{
            if(!response.ok){
                throw new Error(response.status + " " + response.statusText);
            }
            else{
                return response.text();
            }
        })
        .then((data) => {responseHandler(data)})
        .catch((err) => alert(err));
}