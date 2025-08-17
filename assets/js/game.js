    class Draggable {
        imgName = null;
        inDropZone = false;
        isDragging = false;
        offsetX = 0;
        offsetY = 0;
        startOffsetX = 0;
        startOffsetY = 0;

        constructor(imgName, initOffsetY, initOffsetX) {
            this.imgName = imgName;

            const img = document.getElementById(imgName);
            img.style.top = `${initOffsetY}px`;
            img.style.left = `${initOffsetX}px`;
            this.startOffsetX = img.offsetLeft;
            this.startOffsetY = img.offsetTop;

            const beaker = document.getElementById('beaker');

            preventDragging(imgName);

            img.addEventListener("pointerdown", (event) => {
                this.isDragging = true;
                this.offsetX = event.clientX - img.offsetLeft;
                this.offsetY = event.clientY - img.offsetTop;
                img.style.cursor = "grabbing";
            });

            document.addEventListener("pointermove", (event) => {
                if (this.isDragging) {
                    img.style.left = `${event.clientX - this.offsetX}px`;
                    img.style.top = `${event.clientY - this.offsetY}px`;
                    const rect = beaker.getBoundingClientRect(); // Get image coordinates
                    if (event.clientX >= rect.left && event.clientX <= rect.right && event.clientY >= rect.top && event.clientY <= rect.bottom) {
                        if (!this.inDropZone) {
                            beaker.style.opacity = '0.5';
                            this.inDropZone = true;
                        }
                    } else {
                        if (this.inDropZone) {
                            beaker.style.opacity = '1.0';
                            this.inDropZone = false;
                        }
                    }
                }
            });

            document.addEventListener("pointerup", () => {
                if (this.isDragging) {
                    img.style.left = `${this.startOffsetX}px`;
                    img.style.top = `${this.startOffsetY}px`;
                    img.style.cursor = "grab";
                    beaker.style.opacity = '1.0';
                    if (this.inDropZone) {
                        this.inDropZone = false;
                        if (beakerFillType == 'E') {
                            if (this.imgName == 'blueLitmusUnused' || this.imgName == 'redLitmusUnused') {
                                showGeneralWarningMessage('First pour in a solution to test');
                            } else {
                                if (this.imgName == 'water') {
                                    if (goalFillType != 'W') {
                                        showGeneralWarningMessage('Oops, try again as that was not your objective!', function() { showCurrentObjective(); });
                                    } else {
                                        img.style.visibility = "hidden";
                                        animate('beaker', 'assets/images/game/beaker_with_water_#.png', 4, 150);
                                        beakerFillType = 'W';
                                    }
                                }
                                if (this.imgName == 'lemonJuice') {
                                    if (goalFillType != 'L') {
                                        showGeneralWarningMessage('Oops, try again as that was not your objective!', function() { showCurrentObjective(); });
                                    } else {
                                        img.style.visibility = "hidden";
                                        animate('beaker', 'assets/images/game/beaker_with_lemon_#.png', 4, 150);
                                        beakerFillType = 'L';
                                    }
                                }
                                if (this.imgName == 'shampoo') {
                                    if (goalFillType != 'S') {
                                        showGeneralWarningMessage('Oops, try again as that was not your objective!', function() { showCurrentObjective(); });
                                    } else {
                                        img.style.visibility = "hidden";
                                        animate('beaker', 'assets/images/game/beaker_with_shampoo_#.png', 4, 150);
                                        beakerFillType = 'S';
                                    }
                                }
                            }
                        } else if (this.imgName == 'blueLitmusUnused' || this.imgName == 'redLitmusUnused') {
                            showLitmusTest(this.imgName);
                        } else {
                            showGeneralWarningMessage('The beaker appears to be filled already');
                        }
                    }
                }
                this.isDragging = false;
            });
        }

        returnToShelf() {
            const img = document.getElementById(this.imgName);
            const beaker = document.getElementById('beaker');
            img.style.left = `${this.startOffsetX}px`;
            img.style.top = `${this.startOffsetY}px`;
            img.style.cursor = "grab";
            img.style.visibility = 'visible';
        }

    }

    function preventDragging(elementId) { // Prevent default drag behavior
        document.getElementById(elementId).ondragstart = (event) => {
            event.preventDefault();
        };
    }

    function animate(imgName, imgFile, frameCount, frameIntervalMillis, i = 1) {
        if (i <= frameCount) {
            document.getElementById(imgName).src = imgFile.replace('#', '' + (i++));
            setTimeout(() => { animate(imgName, imgFile, frameCount, frameIntervalMillis, i); }, frameIntervalMillis);
        }
    }

    function showGeneralInfoMessage(message, callback) {
          let modal = new bootstrap.Modal(document.getElementById("generalInfoAlertModal"));
          document.getElementById("generalInfoAlertModal").addEventListener("hidden.bs.modal", function () {
            if (typeof callback === "function") {
              callback(); // Execute the passed function
            }
          }, { once: true });
          document.getElementById('generalInfoAlertModalMessage').innerHTML = message;
          modal.show();
    }

    function showGeneralWarningMessage(message, callback) {
          let modal = new bootstrap.Modal(document.getElementById("generalWarningAlertModal"));
          document.getElementById("generalWarningAlertModal").addEventListener("hidden.bs.modal", function () {
            if (typeof callback === "function") {
              callback(); // Execute the passed function
            }
          }, { once: true });
          document.getElementById('generalWarningAlertModalMessage').innerHTML = message;
          modal.show();
    }
