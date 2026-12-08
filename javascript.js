photo.hidden= false;
info.hidden= true;
function revealText(photoId, infoId) {
  var photo = document.getElementById(photoId);
  var info = document.getElementById(infoId);

  photo.hidden = !photo.hidden;
  info.hidden = !info.hidden;
}