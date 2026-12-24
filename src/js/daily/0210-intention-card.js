/* ---------- intention card (daily mode) ---------- */
let editing = false;
function drawIntent() {
  const c = $('intentCard');
  if (editing) {
    c.innerHTML = `<label class="label" for="editIntent">Your intention for the Rosary</label><textarea id="editIntent" placeholder="Someone or something to pray for…">${esc(state.intention || '')}</textarea>
      <div class="intent-row"><span class="meta">Said in the Prayer Before the Rosary</span><span><button class="link-btn" id="editCancel">Cancel</button> <button class="link-btn" id="editSave">Save</button></span></div>`;
    $('editIntent').focus();
    $('editCancel').onclick = () => {
      editing = false;
      drawIntent();
    };
    $('editSave').onclick = () => {
      state.intention = $('editIntent').value.trim();
      editing = false;
      save();
      render();
      toast('Intention saved');
    };
    return;
  }
  c.innerHTML = `<span class="label">Praying for</span>
    <p class="intent-text${state.intention ? '' : ' empty'}">${state.intention ? esc(state.intention) : 'No intention written yet.'}</p>
    <div class="intent-row"><button class="link-btn" id="pickJBtn">From your journal</button><button class="link-btn" id="editBtn">${state.intention ? 'Edit intention' : 'Add an intention'}</button></div>`;
  $('editBtn').onclick = () => {
    editing = true;
    drawIntent();
  };
  $('pickJBtn').onclick = () => {
    jEdit = null;
    jDel = null;
    drawJournal();
    show('journalOverlay');
  };
}
