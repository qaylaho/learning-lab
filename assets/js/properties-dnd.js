    let wordRegistry = {};

    function allowDrop(ev) {
      ev.preventDefault();
    }

    function drag(ev) {
      let el = ev.target;
      if (!el.id) {
        el.id = "word-" + Date.now();
      }
      ev.dataTransfer.setData("text", el.id);
    }

    function drop(ev) {
      ev.preventDefault();
      const wordId = ev.dataTransfer.getData("text");
      const dragged = document.getElementById(wordId);
      const bucket = ev.target.closest('.bucket');
      const wordText = dragged.textContent.trim();

      if (bucket && !bucket.contains(dragged)) {
        const inBucket = Array.from(bucket.querySelectorAll('.word')).map(el => el.textContent.trim());

        if (!inBucket.includes(wordText)) {
          // Remove word from previous registry
          Object.keys(wordRegistry).forEach(bId => {
            wordRegistry[bId] = wordRegistry[bId].filter(w => w !== wordText);
          });

          // Add to new bucket registry
          const bId = bucket.id;
          wordRegistry[bId] = wordRegistry[bId] || [];
          wordRegistry[bId].push(wordText);

          bucket.appendChild(spanToDiv(dragged));
        }
      }
    }

    function spanToDiv(element) {
        const div = document.createElement("div");
        for (let attr of element.attributes) {
          div.setAttribute(attr.name, attr.value);
        }
        div.innerHTML = element.innerHTML;
        element.parentNode.replaceChild(div, element);
        return div;
    }
