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