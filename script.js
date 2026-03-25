// #region COPY THIS REGION
    const restrictedTextarea = document.getElementById("restrictedTextarea");
    const restrictedTextareaLengthCounter = document.getElementById(
    "restrictedTextareaLengthCounter",
    );
    const restrictedTextareaMaxLength = Number(restrictedTextarea.getAttribute("maxlength"));

    restrictedTextarea.addEventListener("input", () => {
    const restrictedTextareaCurrentLength = restrictedTextarea.value.length;

    restrictedTextareaLengthCounter.textContent = `${restrictedTextareaCurrentLength} / ${restrictedTextareaMaxLength}`;

    if (restrictedTextareaCurrentLength >= restrictedTextareaMaxLength) {
        restrictedTextarea.classList.add(
        "restricted-textarea__textarea--max-length-reached",
        );
        restrictedTextareaLengthCounter.classList.add(
        "restricted-textarea__length-counter--max-length-reached",
        );
    } else {
        restrictedTextarea.classList.remove(
        "restricted-textarea__textarea--max-length-reached",
        );
        restrictedTextareaLengthCounter.classList.remove(
        "restricted-textarea__length-counter--max-length-reached",
        );
    }
    });

// #endregion COPY THIS REGION
