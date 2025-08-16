// localStorage.clear()
const ques_form = document.getElementById("ques-form");
const right_div = document.getElementById("right-div");
const entries = document.getElementById("entries");
let entryVal = localStorage.getItem("entryVal")
  ? parseInt(localStorage.getItem("entryVal"))
  : 1;
let entryArray = localStorage.getItem("entryArray")
  ? JSON.parse(localStorage.getItem("entryArray"))
  : []; 

  function addResponseForm(subject, question, questionId) {
    let response_box = document.createElement("div");
  
    let ques = document.createElement("h3");
    ques.innerHTML = "Question";
  
    let ques_list = document.createElement("ul");
    ques_list.id = "r-q-list";
  
    let s = document.createElement("li");
    s.innerHTML = subject;
    let q = document.createElement("li");
    q.innerHTML = question;
  
    let resolve_Btn = document.createElement("button");
    resolve_Btn.innerHTML = "Resolve";
    resolve_Btn.id = "resolve-btn";
  
    resolve_Btn.addEventListener("click", () => {
      resolveQuestion(questionId);
    });
  
    let show_response = document.createElement("div");
    show_response.innerHTML = "";
    show_response.id = "response-id";
    show_response.style.display = "none";
  
    let r_h = document.createElement("h3");
    r_h.innerHTML = "Response";
  
    let rc_ul = document.createElement("div");
    rc_ul.id = "response-list";
  
    show_response.appendChild(r_h);
    show_response.appendChild(rc_ul);
  
    let addResponseInput = document.createElement("div");
    addResponseInput.id = "response";
  
    let add_r_head = document.createElement("h3");
    add_r_head.innerHTML = "Add Response";
  
    let r_name = document.createElement("input");
    r_name.type = "text";
    r_name.placeholder = "Enter Name";
    r_name.id = "r-name";
  
    let r_comment = document.createElement("textarea");
    r_comment.placeholder = "Enter comment";
    r_comment.rows = "5";
    r_comment.cols = "90";
    r_comment.style.padding = "8px 6px";
  
    let r_submit = document.createElement("button");
    r_submit.innerHTML = "Submit";
    r_submit.id = "rs-btn";
  
    r_submit.addEventListener("click", () => {
      if (r_name.value == "" || r_comment.value == "") {
        alert("please enter response first !");
      } else {
        let outer = document.createElement("div");
        outer.id = "outer-box";
  
        let name_list = document.createElement("li");
        name_list.innerHTML = `${r_name.value}`;
        name_list.id = "name-list";
  
        let comment_list = document.createElement("li");
        comment_list.innerHTML = r_comment.value;
  
        // Like and dislike buttons with counters
        let like_dislike_div = document.createElement("div");
        like_dislike_div.id = "like-dislike";
  
        let like_btn = document.createElement("button");
        like_btn.innerHTML = "👍";
        like_btn.id = "like-btn";
        let like_count = document.createElement("span");
        like_count.innerHTML = " 0";
        like_count.id = "like-count";
  
        let dislike_btn = document.createElement("button");
        dislike_btn.innerHTML = "👎";
        dislike_btn.id = "dislike-btn";
        let dislike_count = document.createElement("span");
        dislike_count.innerHTML = " 0";
        dislike_count.id = "dislike-count";
  
        like_btn.addEventListener("click", () => {
          like_count.innerHTML = ` ${parseInt(like_count.innerHTML) + 1}`;
          const questionEntry = entryArray.find(
            (entry) => entry.id === questionId
          );
          if (questionEntry) {
            const responseEntry = questionEntry.responses.find(
              (response) =>
                response.name === r_name.value &&
                response.comment === r_comment.value
            );
            if (responseEntry) {
              responseEntry.likes = parseInt(like_count.innerHTML);
              localStorage.setItem("entryArray", JSON.stringify(entryArray));
              displayResponses(questionEntry.responses, rc_ul);
            }
          }
        });
  
        dislike_btn.addEventListener("click", () => {
          dislike_count.innerHTML = ` ${parseInt(dislike_count.innerHTML) + 1}`;
          const questionEntry = entryArray.find(
            (entry) => entry.id === questionId
          );
          if (questionEntry) {
            const responseEntry = questionEntry.responses.find(
              (response) =>
                response.name === r_name.value &&
                response.comment === r_comment.value
            );
            if (responseEntry) {
              responseEntry.dislikes = parseInt(dislike_count.innerHTML);
              localStorage.setItem("entryArray", JSON.stringify(entryArray));
              displayResponses(questionEntry.responses, rc_ul);
            }
          }
        });
  
        like_dislike_div.appendChild(like_btn);
        like_dislike_div.appendChild(like_count);
        like_dislike_div.appendChild(dislike_btn);
        like_dislike_div.appendChild(dislike_count);
  
        outer.appendChild(name_list);
        outer.appendChild(comment_list);
        outer.appendChild(like_dislike_div);
  
        const questionEntry = entryArray.find((entry) => entry.id === questionId);
        if (questionEntry) {
          questionEntry.responses.push({
            name: r_name.value,
            comment: r_comment.value,
            likes: 0,
            dislikes: 0,
          });
          localStorage.setItem("entryArray", JSON.stringify(entryArray));
          show_response.style.display = "block";
          rc_ul.appendChild(outer);
        }
  
        r_name.value = "";
        r_comment.value = "";
      }
    });
  
    addResponseInput.appendChild(add_r_head);
    addResponseInput.appendChild(r_name);
    addResponseInput.appendChild(r_comment);
  
    ques_list.appendChild(s);
    ques_list.appendChild(q);
  
    response_box.appendChild(ques);
    response_box.appendChild(ques_list);
    response_box.appendChild(resolve_Btn);
    response_box.appendChild(show_response);
  
    response_box.appendChild(addResponseInput);
    response_box.appendChild(r_submit);
  
    right_div.appendChild(response_box);
  
    const questionEntry = entryArray.find((entry) => entry.id === questionId);
    if (questionEntry && questionEntry.responses.length > 0) {
      show_response.style.display = "block";
      displayResponses(questionEntry.responses, rc_ul);
    }
  }
  

function displayResponses(responses, responseContainer) {
  responseContainer.innerHTML = "";
  responses.sort((a, b) => b.likes - a.likes);
  responses.forEach((response) => {
    let outer = document.createElement("div");
    outer.id = "outer-box";

    let name_list = document.createElement("li");
    name_list.innerHTML = response.name;
    name_list.id = "name-list";
    let comment_list = document.createElement("li");
    comment_list.innerHTML = response.comment;

    // Like and dislike buttons with counters
    let like_dislike_div = document.createElement("div");
    like_dislike_div.id = "like-dislike";

    let like_btn = document.createElement("button");
    like_btn.innerHTML = "👍";
    like_btn.id = "like-btn";
    let like_count = document.createElement("span");
    like_count.innerHTML = ` ${response.likes}`;
    like_count.id = "like-count";

    let dislike_btn = document.createElement("button");
    dislike_btn.innerHTML = "👎";
    dislike_btn.id = "dislike-btn";
    let dislike_count = document.createElement("span");
    dislike_count.innerHTML = ` ${response.dislikes}`;
    dislike_count.id = "dislike-count";

    like_btn.addEventListener("click", () => {
      like_count.innerHTML = ` ${parseInt(like_count.innerHTML) + 1}`;
      const questionEntry = entryArray.find((entry) =>
        entry.responses.includes(response)
      );
      if (questionEntry) {
        response.likes = parseInt(like_count.innerHTML);
        localStorage.setItem("entryArray", JSON.stringify(entryArray));
        displayResponses(questionEntry.responses, responseContainer);
      }
    });

    dislike_btn.addEventListener("click", () => {
      dislike_count.innerHTML = ` ${parseInt(dislike_count.innerHTML) + 1}`;
      const questionEntry = entryArray.find((entry) =>
        entry.responses.includes(response)
      );
      if (questionEntry) {
        response.dislikes = parseInt(dislike_count.innerHTML);
        localStorage.setItem("entryArray", JSON.stringify(entryArray));
        displayResponses(questionEntry.responses, responseContainer);
      }
    });

    like_dislike_div.appendChild(like_btn);
    like_dislike_div.appendChild(like_count);
    like_dislike_div.appendChild(dislike_btn);
    like_dislike_div.appendChild(dislike_count);

    outer.appendChild(name_list);
    outer.appendChild(comment_list);
    outer.appendChild(like_dislike_div);

    responseContainer.appendChild(outer);
  });
}

function timeSince(date) {
  const seconds = Math.floor((new Date() - new Date(date)) / 1000);
  let interval = seconds / 31536000;

  if (interval > 1) {
    return Math.floor(interval) + " years";
  }
  interval = seconds / 2592000;
  if (interval > 1) {
    return Math.floor(interval) + " months";
  }
  interval = seconds / 86400;
  if (interval > 1) {
    return Math.floor(interval) + " days";
  }
  interval = seconds / 3600;
  if (interval > 1) {
    return Math.floor(interval) + " hours";
  }
  interval = seconds / 60;
  if (interval > 1) {
    return Math.floor(interval) + " minutes";
  }
  return Math.floor(seconds) + " seconds";
}

function addInformation(subject, question) {
  const timestamp = new Date().toISOString();
  let box = createEntryBox({
    id: entryVal,
    sub: subject,
    ques: question,
    timestamp: timestamp,
    responses: [],
    favorite: false,
  });
  entries.appendChild(box);

  const newEntry = {
    id: entryVal,
    sub: subject,
    ques: question,
    timestamp: timestamp,
    responses: [],
    favorite: false,
  };
  entryArray.push(newEntry);
  localStorage.setItem("entryArray", JSON.stringify(entryArray));
  localStorage.setItem("entryVal", entryVal);

  entryVal++;
}

function createEntryBox(entry) {
  let box = document.createElement("div");
  box.style.cursor = "pointer";
  box.id = "entry-box";

  let holder = document.createElement("div");
  holder.id = "holder";

  let sub = document.createElement("h2");
  sub.id = "subject";
  sub.innerHTML = entry.sub;

  let ques = document.createElement("p");
  ques.id = "question";
  ques.innerHTML = entry.ques;

  let time = document.createElement("p");
  time.id = "time"
  time.innerHTML = "Added " + timeSince(entry.timestamp) + " ago";

  let star = document.createElement("span");
  star.innerHTML = entry.favorite ? "⭐" : "☆";
  star.style.cursor = "pointer";
  star.id = "star-icon";

  star.addEventListener("click", (event) => {
    event.stopPropagation();
    entry.favorite = !entry.favorite;
    star.innerHTML = entry.favorite ? "⭐" : "☆";
    localStorage.setItem("entryArray", JSON.stringify(entryArray));
    displayEntries();
  });

  holder.appendChild(sub);
  holder.appendChild(star);

  box.appendChild(holder);
  box.appendChild(ques);
  box.appendChild(time);

  box.addEventListener("click", () => {
    right_div.innerHTML = "";
    addResponseForm(entry.sub, entry.ques, entry.id);
  });

  return box;
}


function updateTimes() {
    document.querySelectorAll("#time").forEach((element, index) => {
        element.innerHTML = "Added " + timeSince(entryArray[index].timestamp) + " ago";
    });
}


function loadQuestionForm() {
  right_div.innerHTML = "";

  let box = document.createElement("div");
  box.style.display = "none";

  let head1 = document.createElement("h1");
  head1.innerHTML = `Welcome To Discussion Portal`;

  let para1 = document.createElement("p");
  para1.innerHTML = `Enter a subject and questions to get started`;

  let inputs = document.createElement("div");
  inputs.id = "inp-right";

  let sub_inp = document.createElement("input");
  sub_inp.type = "text";
  sub_inp.id = "sub-inp";
  sub_inp.placeholder = "Enter Subject";

  let ques_inp = document.createElement("textarea");
  ques_inp.placeholder = "Enter Question ...";
  ques_inp.id = "ques-inp";
  ques_inp.rows = "17";
  ques_inp.cols = "90";

  let s_btn = document.createElement("button");
  s_btn.innerHTML = `Submit`;
  s_btn.id = "s-btn";

  inputs.appendChild(sub_inp);
  inputs.appendChild(ques_inp);

  box.appendChild(head1);
  box.appendChild(para1);
  box.appendChild(inputs);
  box.appendChild(s_btn);

  box.style.display = "block";
  right_div.appendChild(box);

  const submit_Btn = document.getElementById("s-btn");

  submit_Btn.addEventListener("click", () => {
    if (sub_inp.value === "" || ques_inp.value === "") {
      alert("Please Provide all the Information first !");
    } else {
      addInformation(sub_inp.value, ques_inp.value);
      sub_inp.value = "";
      ques_inp.value = "";
      box.style.display = "none";
    }
  });
}

ques_form.addEventListener("click", () => {
  loadQuestionForm();
});

window.onload = () => {
  displayEntries();
  setInterval(updateTimes, 1000);
  
};

function displayEntries(searchQuery = "") {
  entries.innerHTML = "";
  const filteredEntries = entryArray.filter((entry) => {
    return (
      entry.sub.toLowerCase().includes(searchQuery) ||
      entry.ques.toLowerCase().includes(searchQuery)
    );
  });
  filteredEntries.sort((a, b) => b.favorite - a.favorite);
  filteredEntries.forEach((entry) => {
    let box = createEntryBox(entry);
    entries.appendChild(box);
  });
}

function resolveQuestion(questionId) {
  entryArray = entryArray.filter((entry) => entry.id !== questionId);
  localStorage.setItem("entryArray", JSON.stringify(entryArray));
  displayEntries();
  right_div.innerHTML = "";
}

document.getElementById("inp1").addEventListener("input", () => {
  const searchQuery = document.getElementById("inp1").value.toLowerCase();
  displayEntries(searchQuery);
});
