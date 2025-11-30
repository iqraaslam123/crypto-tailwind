
let track = document.getElementById("logoTrack");
let offset = 0;

function autoSlide() {
  offset -= 180; // scroll amount per move
  track.style.transform = `translateX(${offset}px)`;

  // reset when half track covered (because duplicated list)
  if (Math.abs(offset) >= track.scrollWidth / 2) {
    offset = 0;
    track.style.transform = `translateX(0px)`;
  }
}

setInterval(autoSlide, 2000); // slide every 2 sec


// Accordion functionality

document.querySelectorAll('.accordion-toggle').forEach(button => {
    button.addEventListener('click', () => {
        const accordion = button.parentElement;
        const content = accordion.querySelector('.accordion-content');
        const icon = button.querySelector('.accordion-icon');

        // Close all other accordions (optional)
        document.querySelectorAll('.accordion').forEach(item => {
            if (item !== accordion) {
                item.classList.remove('active');
                item.querySelector('.accordion-content').style.maxHeight = null;
                item.querySelector('.accordion-icon').style.transform = "rotate(0deg)";
            }
        });

        // Toggle current accordion
        accordion.classList.toggle('active');

        if (accordion.classList.contains('active')) {
            content.style.maxHeight = content.scrollHeight + "px";
            icon.style.transform = "rotate(180deg)";
        } else {
            content.style.maxHeight = null;
            icon.style.transform = "rotate(0deg)";
        }
    });
});

// send



document.getElementById("sendMsg").addEventListener("click", function() {
  Swal.fire({
        position: 'top-end',  
        icon: 'success',
        title: 'Message Sent',
        showConfirmButton: false,
        timer: 1500
    });
  });

  // toggle menu
  const menuBtn = document.getElementById('menu-btn');
  const menu = document.getElementById('menu');
  const mobileButtons = document.getElementById('mobile-buttons');

  menuBtn.addEventListener('click', () => {

    menu.classList.toggle('hidden');

    mobileButtons.classList.toggle('hidden');
    
  });

