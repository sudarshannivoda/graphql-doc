(function () {
  let navScroll = document.getElementById('navication-scroll');
  let header = document.querySelector('nav header');
  let active = document.querySelector('.slds-is-active a');

  if (active)
    navScroll.scrollTop =
      active.offsetTop -
      header.offsetHeight -
      Math.ceil(active.offsetHeight / 2);
})();
