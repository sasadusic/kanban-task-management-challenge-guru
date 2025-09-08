const addTask = document.getElementById('add-task')
const addBtn = document.getElementById('add-btn')
const modal = document.getElementById('modal')
const details = document.getElementById('details')
const detailsCard = document.getElementById('details-card')
const themeSvitch = document.getElementById('theme-svitch')
const hideSide = document.getElementById('hide-side')
const side = document.getElementById('side')
const board = document.getElementById('board')
const main = document.getElementById('main')
const nav = document.getElementById('nav')
const boardName = document.getElementById('board-name')
const newBoardBtn = document.getElementById('new')
const newBoardModal = document.getElementById('new-board-modal')
const newBoardForm = document.getElementById('new-board-form')
const newBoardName = document.getElementById('new-board-name')
const newBoardInputCont = document.getElementById('new-board-input-cont')
const options = document.getElementById('options')
const boardNum = document.getElementById('board-num')
const todoNum = document.getElementById('todo-num')
const doingNum = document.getElementById('doing-num')
const doneNum = document.getElementById('done-num')
const title = document.getElementById('title')
const descript = document.getElementById('descript')
const newTaskStatus = document.getElementById('status')
const newTaskForm = document.getElementById('new-task-form')
const subTasksCont = document.getElementById('sub-tasks-cont')
const newSubTask = document.getElementById('new-sub-task')
const boardOptions = document.getElementById('board-options')
const renameBoard = document.getElementById('rename-board')
const deleteBoard = document.getElementById('delete-board')
const boardOptionsModal = document.getElementById('board-options-modal')
const colPlusBody = document.getElementById('col-body-plus')
const newColModal = document.getElementById('new-col')
const newColForm = document.getElementById('new-col-form')
const newColName = document.getElementById('new-col-name')
const cols = document.querySelectorAll('.col-body')
const removeSubTasks = document.querySelectorAll('.sub')
const boardOptionsBtn = boardOptions.querySelector('i')

let fetchData

let currentBoard

// Board options open modal
boardOptionsBtn.onclick = () => {
  boardOptionsModal.showModal()
}
// Close board options modal 
boardOptionsModal.onclick = (e) => {
    const rect1 = boardOptionsModal.getBoundingClientRect();
  const isInDialog1 =
    e.clientX >= rect1.left &&
    e.clientX <= rect1.right &&
    e.clientY >= rect1.top &&
    e.clientY <= rect1.bottom;

  if (!isInDialog1) {
    boardOptionsModal.close();
    newTaskForm.reset()
  }
}
// Delete board
deleteBoard.onclick = () => {

}
hideSide.onclick = () => {
    hideSide.classList.toggle('hide-active')
    side.classList.toggle('side-active')
    board.classList.toggle('board-active')

    if(hideSide.classList.contains('hide-active')){
        hideSide.innerHTML = `<i class="bi bi-eye-fill"></i>`
    }else{
        hideSide.innerHTML = `<i class="bi bi-eye-slash-fill"></i><span>Hide Sidebar</span>`

    }
}

themeSvitch.onclick = () => {
    themeSvitch.classList.toggle('theme-light')
    main.classList.toggle('main-light')
}
addTask.onclick = (e) => {
    modal.showModal()
    e.stopPropagation()
}
detailsCard.onclick = (event) => {
    // console.log('details open')
      event.stopPropagation()
    details.showModal()

    
  }

colPlusBody.onclick = () => {
  newColModal.showModal()
}

newColModal.onclick = (e) => {
  const rect = newColModal.getBoundingClientRect()
  const isinDialog =
  e.clientX >= rect.left &&
  e.clientX <= rect.right &&
  e.clientY >= rect.top &&
  e.clientY <= rect.bottom

  if(!isinDialog){
    newColModal.close()
    newColForm.reset()
    const err = newColModal.querySelector('.error-message')
    if(err) err.remove()
  }
}

newColForm.onsubmit = (e) => {
  e.preventDefault()
  const newColN = newColName.value.trim()
  if(newColN.length < 3){
    const oldErr = newColModal.querySelector('.error-message')
    if(!oldErr){
      const err = document.createElement('div')
      err.classList = 'error-message'
      err.innerHTML = 'Column name canot be shorter than 3 characters!'
      const cont = newColForm.querySelector('.input-cont')
      cont.appendChild(err)
    }
  }
  else{
    alert(`New Column ${newColN} created`)
    newColModal.close()
    newColForm.reset()
    const err = newColModal.querySelector('.error-message')
    err.remove()
  }
}

deleteBoard.onclick = () => {
  if(confirm('Are you sure you want to delete this board?')){
    if(fetchData.length > 0){
      fetchData = fetchData.filter(board => board.boardName !== currentBoard)
      if(fetchData.length > 0){

        currentBoard = fetchData[0].boardName
        boardName.innerHTML = currentBoard.boardName
        boardName.innerHTML = currentBoard
      }else{
        currentBoard = null
        boardName.innerHTML = 'There are no boards'
      }
    }else{
      currentBoard = null
      boardName.innerHTML = 'There are no boards'
    }
    renderCards()
    renderNav()
    boardOptionsModal.close()
  }
}
  
newTaskForm.onsubmit = (e) => {
  e.preventDefault()
  if(title.value.length < 3){
    const error = document.createElement('div')
    error.classList.add('error-message')
    error.innerText = 'Tittle cannot be shorter than 3 characters!'
    const errorExist = title.parentElement.querySelector('.error-message')
    if(!errorExist) title.parentElement.appendChild(error)
  }if(descript.value.length < 3){
    const error = document.createElement('div')
    error.classList.add('error-message')
    error.innerText = 'Description cannot be shorter than 3 characters!'
    const errorExist = descript.parentElement.querySelector('.error-message')
    if(!errorExist) descript.parentElement.appendChild(error)
    }
  if (title.value.length > 3){
    const error = title.parentElement.querySelector('.error-message')
    if(error) title.parentElement.removeChild(error)
    }
  if (descript.value.length > 3){
    const error = descript.parentElement.querySelector('.error-message')
    if(error) descript.parentElement.removeChild(error)
    }
  if(title.value.length > 3 && descript.value.length > 3){
    const newTask = {
      title: title.value.trim(),
      description: descript.value.trim(),
      status: newTaskStatus.value,
      subtasks: []
    }

    const subtaskList = newTaskForm.querySelectorAll('.subtask')
    if(subtaskList){
      subtaskList.forEach(subTask => {
        if(subTask.value.length > 0){
          const newSubtask = {
            "subtaskName": subTask.value,
            "subtaskDone": false
          }
          newTask.subtasks.push(newSubtask)
        }
      })
    }


    const boardIndex = fetchData.findIndex(board => board.boardName === currentBoard)
    if(boardIndex !== -1){
      fetchData[boardIndex].tasks.push(newTask)
      renderCards(fetchData[boardIndex])
      modal.close()
      newTaskForm.reset()
      console.log(newTaskStatus.value)
    }
  }
}

removeSubTasks.forEach(removeSubTask => {
  removeSubTask.onclick = () => {
    const subtaskCont = removeSubTask.parentElement
    subtaskCont.remove()
  }
})

newSubTask.onclick = () => {
  const subTaskCont = document.createElement('div')
  subTaskCont.classList.add('sub-task-cont')
  subTaskCont.innerHTML = `
  <input class="input subtask" placeholder="e.g. Make coffee" type="text">
  <i class="sub bi bi-x" ></i>
  `
  subTasksCont.appendChild(subTaskCont)
  
  const removeSubTasks = document.querySelectorAll('.sub')
  removeSubTasks.forEach(removeSubTask => {
    removeSubTask.onclick = () => {
      const subtaskCont = removeSubTask.parentElement
      subtaskCont.remove()
    }
  })
}

modal.addEventListener('click', function (e) {
  const rect1 = modal.getBoundingClientRect();
  const isInDialog1 =
    e.clientX >= rect1.left &&
    e.clientX <= rect1.right &&
    e.clientY >= rect1.top &&
    e.clientY <= rect1.bottom;

  if (!isInDialog1) {
    modal.close();
    newTaskForm.reset()
    const errors = modal.querySelectorAll('.error-message');
    errors.forEach(error => error.remove());
  }
});

details.addEventListener('click', function (e) {
  const rect = details.getBoundingClientRect();
  const isInDialog =
    e.clientX >= rect.left &&
    e.clientX <= rect.right &&
    e.clientY >= rect.top &&
    e.clientY <= rect.bottom;

  if (!isInDialog) {
    details.close();
  }
});

window.addEventListener('resize', () => {
if(window.innerWidth < 768){
    addTask.innerHTML = '+'
}else{
    addTask.innerHTML = '+Add New Task'
}
})
// Create new Board
newBoardBtn.onclick = (e) => {
  e.stopPropagation()
  newBoardModal.showModal()
}
newBoardModal.addEventListener('click', function (e) {
  const rect1 = newBoardModal.getBoundingClientRect();
  const isInDialog1 =
    e.clientX >= rect1.left &&
    e.clientX <= rect1.right &&
    e.clientY >= rect1.top &&
    e.clientY <= rect1.bottom;

  if (!isInDialog1) {
    newBoardForm.reset()
    newBoardModal.close();
    const error = newBoardModal.querySelector('.error-message')
    error.remove()
  }
});
newBoardForm.onsubmit = (e) => {
  e.preventDefault()
  const newBoard = newBoardName.value.trim()
  if(newBoard.length < 3){
    const errorMessage = document.createElement('div')
    errorMessage.classList.add('error-message')
    errorMessage.id = 'error'
    errorMessage.innerText = 'Board name cannot be shorter than 3 characters!'
    newBoardInputCont.appendChild(errorMessage)
    newBoardName.classList.add('new-board-name-error')
  }else{
    newBoardName.classList.remove('new-board-name-error')
    const newBoardVar = {
      boardName: newBoard,
      tasks: []
    }
    fetchData.push(newBoardVar)
    currentBoard = newBoard

    renderNav()
    renderCards(newBoardVar)

      // Postavi novi board kao aktivan
    document.querySelectorAll('.nav-link').forEach(link => {
      if (link.id === newBoard) {
        link.classList.add('nav-active');
      } else {
        link.classList.remove('nav-active');
      }
    });

    newBoardModal.close()
    newBoardForm.reset()
    boardName.innerText = newBoard
  }
}
// Renderuj nav
const renderNav = () => {

  nav.innerHTML = ''
if(fetchData){

  fetchData.forEach((board, index) => {
    const link = document.createElement('div')
    link.classList.add('nav-link')
    link.id = board.boardName
    if(index === 0){
      link.classList.add('nav-active')

    }
    link.innerHTML = `<i class="bi bi-calendar2-week"></i> ${board.boardName}`
    // console.log(board.boardName)
    nav.appendChild(link)
    
    // Navigate between Boards
      const navLinks = document.querySelectorAll('.nav-link')
      navLinks.forEach((navLink, index) => {
        navLink.onclick = () => {
          // console.log(navLink.id)
          const board = fetchData.find(b => b.boardName === navLink.id)
          renderCards(board)
          currentBoard = board
          navLinks.forEach(nl => nl.classList.remove('nav-active'))
          navLink.classList.add('nav-active')
          boardName.innerText = board.boardName
        }
      })
      // console.log(navLinks)
        boardNum.innerText = fetchData.length
    });
  }else{
    boardNum.innerText = '0'
  }
}
// Renderuj karte
const renderCards = (board = fetchData[0]) => {
  cols.forEach(col => col.innerHTML = '')
  // Render cards
  if(board){

  
    board.tasks.forEach((task, index) => {
      
      const totalSubs = task.subtasks ? task.subtasks.length : 0;
      const finishSubs = task.subtasks.filter(sub => sub.subtaskDone === true).length
      const subNum = `${finishSubs} of ${totalSubs} subtasks`

      const card = document.createElement('div')
      card.classList.add('card')
      card.innerHTML = `
      <div class="card-header">${task.title}</div>
                            <div class="sub-num">${subNum}</div>
      `
      // Render details to card modal
      card.addEventListener('click', () => {

        // rendering HTML for subtasks
        let subTasksHTML = ''
        task.subtasks.forEach((subTask, i) => {
          const checked = subTask.subtaskDone ? 'checked' : ''
          const checkedClass = subTask.subtaskDone ? 'checked' : ''

          subTasksHTML += `
          <div class='input-cont d-input-cont'>
          <input type='checkbox' class='check ${checkedClass}' id='task-${i}' data-index="${i}" ${checked}>
          <label for='task-${i}' class='label'>${subTask.subtaskName}</label>
          </div>
          `
        })

        details.innerHTML = `
                             <div class="d-modal-header">
                         <h3 class="m-heading">${task.title}</h3>
                         <i class="bi bi-three-dots-vertical"></i>
                        </div>
                    <div class="modal-body">
                        <p class="phar muted detail-desc">${task.description}</p>
                        <form action="" class="form" id="detail-form">
                            <p class="phar sub-phar">Subtasks (${finishSubs} of ${totalSubs})</p>
                            ${subTasksHTML}
                            <!-- Options -->
                            <div class="input-cont">
                                <label for="status" class="label">Status</label>
                                <select class="input status" id="status">
                                    <option class="option" value="todo" ${task.status === 'todo' ? 'selected' : ''}>Todo</option>
                                    <option class="option" value="doing" ${task.status === 'doing' ? 'selected' : ''}>Doing</option>
                                    <option class="option" value="done" ${task.status === 'done' ? 'selected' : ''}>Done</option>
                                </select>
                            </div>
                            <!-- Options -->
                        </form>
                    </div>`

        details.showModal()

         // Event listener za promenu checkbox-a
        //  console.log(cBoxes)
        details.querySelectorAll('.check').forEach((checkbox) => {
          checkbox.addEventListener('change', () => {
            const idx = parseInt(checkbox.dataset.index);
            task.subtasks[idx].subtaskDone = checkbox.checked;
            // console.log(task.subtasks[idx].subtaskDone)
            // renderCards(board);
          });
        });
        // Event listener za promenu statusa
        details.querySelector('#status').addEventListener('change', (e) => {
          task.status = e.target.value
          renderCards(board)
        })

      })

      cols.forEach(col => {

        if(col.id === task.status){col.appendChild(card)}
      }
      )
  })
  // render todoNum, doing, done num
  const todoNumVar = board.tasks.filter(task => task.status === 'todo').length
  todoNum.innerText = todoNumVar
  
  const doingNumVar = board.tasks.filter(task => task.status === 'doing').length
  doingNum.innerText = doingNumVar
  
  const doneNumVar = board.tasks.filter(task => task.status === 'done').length
  doneNum.innerText = doneNumVar
}else{
  todoNum.innerText = '0'
  doingNum.innerText = '0'
  doneNum.innerText = '0'

}
}


// Fetch JSON data
fetch('./data.json')
.then(response => {
  if(!response.ok){throw new Error('Greska prilikom ucitavanja JSON fajla')
  }
  return response.json()
}).then(data => {
  fetchData = data
  renderNav()
  renderCards()
  currentBoard = fetchData[0].boardName
}).catch(error => console.log(`Greska ${error}`))

