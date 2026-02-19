let sentenca = "Oi, tudo bem?; como você está?; o dia está lindo";
let partes = sentenca.split(";");
let escritura = document.querySelector('p');
escritura.innerHTML = partes[0] + "<br>" + partes[1] + "<br>" + partes[2];