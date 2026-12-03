

function showWelcome() {
    var msg = document.getElementById('welcomeMsg');
    if (msg.style.display == 'block') {
        msg.style.display = 'none';
    } else {
        msg.style.display = 'block';
    }
}

// دالة تغيير لون الخلفية
var colors = ['#e8f5e9', '#fff8e1', '#f3e5f5', '#e1f5fe', '#fce4ec'];
var index = 0;

function changeColor() {
    index = index + 1;
    if (index >= colors.length) {
        index = 0;
    }
    document.body.style.backgroundColor = colors[index];
}