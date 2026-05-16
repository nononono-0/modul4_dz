document.addEventListener("DOMContentLoaded", () => {
  // вот это лучше вам не трогать, внутри тултипов оставил подсказки к выполнению задач
  enableTooltips();

  // с этим обьектом вы будете работать
  const academicGroupsContainer = {
    curator: "Глазунова",
    groups: [
      {
        id: "britsp251",
        title: "БРИЦП251",
        students: [
          { name: "Абеленцев Марк" },
          { name: "Бородин Александр" },
          { name: "Казазян Арина" },
          { name: "Карпив Полина" },
          { name: "Куренков Всеволод" },
          { name: "Ли Вадим" },
          { name: "Морунов Пётр" },
          { name: "Мосоровчук Анна" },
          { name: "Нечаев Валерий" },
          { name: "Николенко Софья" },
          { name: "Новикова Полина" },
          { name: "Олейник София" },
          { name: "Саблина Мария" },
          { name: "Смирнов Илья" },
          { name: "Смирнов Макар" },
          { name: "Тищенко Глафира" },
          { name: "Эверглен Мелани" },
        ],
      },
      {
        id: "britsp252",
        title: "БРИЦП252",
        students: [
          { name: "Белов Александр" },
          { name: "Борисова Виктория" },
          { name: "Бухарина Василиса" },
          { name: "Дегай Всеволод" },
          { name: "Исаев Артём" },
          { name: "Камнев Иван" },
          { name: "Колодяжный Степан" },
          { name: "Курпаяниди Эллина" },
          { name: "Куфаев Владислав" },
          { name: "Ломсадзе Олег" },
          { name: "Никифорова Елизавета" },
          { name: "Носкова Анастасия" },
          { name: "Пилипенко Дмитрий" },
          { name: "Салмин Пётр" },
          { name: "Степанова Софья" },
          { name: "Сукоркин Мирон" },
          { name: "Шамров Данил" },
          { name: "Этука Александр" },
        ],
      },
    ],
  };

  //task35
  const toggleGroupsTrigger = document.querySelector('[data-js="t35-show"]');
  const groupsListContainer = document.querySelector('[data-js="t35-list"]');
  toggleGroupsTrigger.addEventListener("click", () => {
    if (groupsListContainer.children.length === 0) {
      academicGroupsContainer.groups.forEach(currentGroupNode => {
        let singleGroupItem = document.createElement('li');
        singleGroupItem.textContent = currentGroupNode.title;
        groupsListContainer.appendChild(singleGroupItem);
      });
      toggleGroupsTrigger.textContent = "Скрыть группы";
    } else {
      groupsListContainer.innerHTML = '';
      toggleGroupsTrigger.textContent = "Показать группы";
    }
  });

  //task36
  const groupSelectionWrapper = document.querySelector('[data-js="t36-buttons"]');
  const studentsDisplayList = document.querySelector('[data-js="t36-list"]')
  for (const singleGroupButton of groupSelectionWrapper.children) {
    singleGroupButton.addEventListener("click", () => {
      let matchingGroupData = academicGroupsContainer.groups.find(targetGroup => targetGroup.id === singleGroupButton.dataset.groupId);
      studentsDisplayList.innerHTML = '';
      matchingGroupData.students.forEach(groupMember => {
        let studentListItemNode = document.createElement('li');
        studentListItemNode.textContent = groupMember.name;
        studentsDisplayList.appendChild(studentListItemNode);
      });
    });
  }
  //task37
  const counterButtonsWrapper = document.querySelector('[data-js="t37-buttons"]');
  const quantityOutputField = document.querySelector('[data-js="t37-out"]')
  for (const quantitativeButton of counterButtonsWrapper.children) {
    quantitativeButton.addEventListener("click", () => {
      let calculatedGroupReference = academicGroupsContainer.groups.find(lookupGroup => lookupGroup.id === quantitativeButton.dataset.groupId);
      let calculatedStudentsSum = calculatedGroupReference.students.length;
      quantityOutputField.textContent = "Студентов: " + calculatedStudentsSum;
    })
  }

  //task38
  const pickerActionButtonsGroup = document.querySelector('[data-js="t38-buttons"]');
  const randomSelectionTrigger = document.querySelector('[data-js="t38-pick"]');
  const activeGroupNameIndicator = document.querySelector('[data-js="t38-current"]');
  const singleStudentOutputBlock = document.querySelector('[data-js="t38-out"]');

  let activeSelectedGroupId = "britsp251";

  for (const switchGroupButton of pickerActionButtonsGroup.children) {
    switchGroupButton.addEventListener("click", () => {
      let contextGroupPointer = academicGroupsContainer.groups.find(iterableGroup => iterableGroup.id === switchGroupButton.dataset.groupId);
      activeGroupNameIndicator.textContent = "Текущая группа: " + contextGroupPointer.title;
      activeSelectedGroupId = switchGroupButton.dataset.groupId;
    })
  }
  randomSelectionTrigger.addEventListener("click", () => {
    let focalGroupReference = academicGroupsContainer.groups.find(searchGroup => searchGroup.id === activeSelectedGroupId);
    let randomGeneratedIndex = Math.floor(Math.random() * focalGroupReference.students.length);
    let dynamicallyPickedStudent = focalGroupReference.students[randomGeneratedIndex];
    singleStudentOutputBlock.textContent = "Студент: " + dynamicallyPickedStudent.name;
  });

  //task39
  const dashboardControlButtons = document.querySelector('[data-js="t39-buttons"]');
  const groupCardTitleNode = document.querySelector('[data-js="t39-title"]');
  const groupCardCuratorNode = document.querySelector('[data-js="t39-curator"]');
  const groupCardStudentsList = document.querySelector('[data-js="t39-list"]');

  for (const cardActivationButton of dashboardControlButtons.children) {
    cardActivationButton.addEventListener("click", () => {
      let descriptiveGroupObject = academicGroupsContainer.groups.find(filterGroup => filterGroup.id === cardActivationButton.dataset.groupId);
      groupCardTitleNode.textContent = descriptiveGroupObject.title;
      groupCardCuratorNode.textContent = "Куратор: " + academicGroupsContainer.curator;
      groupCardStudentsList.innerHTML = '';
      descriptiveGroupObject.students.forEach(iteratedStudent => {
        let genericStudentElementNode = document.createElement('li');
        genericStudentElementNode.textContent = iteratedStudent.name;
        groupCardStudentsList.appendChild(genericStudentElementNode);
      });
    })
  }

  //task40
  const tabSwitchersContainer = document.querySelector('[data-js="t40-buttons"]');
  const compositeStudentsTargetList = document.querySelector('[data-js="t40-list"]');
  const countIndicatorBadge = document.querySelector('[data-js="t40-count"]');

  function updateInterfaceView(targetIdentifier) {
    const activeViewGroupModel = academicGroupsContainer.groups.find(lookupModel => lookupModel.id === targetIdentifier);

    if (!activeViewGroupModel) return;

    countIndicatorBadge.textContent = "Студентов: " + activeViewGroupModel.students.length;
    compositeStudentsTargetList.innerHTML = '';

    activeViewGroupModel.students.forEach(individualStudentItem => {
      const distinctStudentLiNode = document.createElement('li');
      distinctStudentLiNode.textContent = individualStudentItem.name;
      compositeStudentsTargetList.appendChild(distinctStudentLiNode);
    });
  }

  for (const viewSelectionTab of tabSwitchersContainer.children) {
    viewSelectionTab.addEventListener("click", () => {
      for (const siblingTabButton of tabSwitchersContainer.children) {
        siblingTabButton.classList.remove('is-active');
      }
      viewSelectionTab.classList.add('is-active');
      updateInterfaceView(viewSelectionTab.dataset.groupId);
    });
  }

  //task41
  const catalogControlButtonsGrid = document.querySelector('[data-js="t41-buttons"]');
  const standaloneRandomSelectorBtn = document.querySelector('[data-js="t41-random"]');
  const primaryCountDisplayLabel = document.querySelector('[data-js="t41-count"]');
  const primaryRandomStudentOutputLabel = document.querySelector('[data-js="t41-random-out"]');
  const infoCardHeaderTitle = document.querySelector('[data-js="t41-title"]');
  const infoCardCuratorLabel = document.querySelector('[data-js="t41-curator"]');
  const infoCardOrderedStudentsList = document.querySelector('[data-js="t41-list"]');

  let activeCatalogGroupId;
  function lookUpGroupInDatabase(uniqueId) {
    return academicGroupsContainer.groups.find(elementGroup => elementGroup.id === uniqueId);
  }

  function fillStudentsUnorderedList(studentsCollection) {
    infoCardOrderedStudentsList.innerHTML = '';
    studentsCollection.forEach(individualPerson => {
      let literalStudentLi = document.createElement('li');
      literalStudentLi.textContent = individualPerson.name;
      infoCardOrderedStudentsList.appendChild(literalStudentLi);
    });
  }

  function populateVisualDataCard(groupEntity) {
    infoCardHeaderTitle.textContent = groupEntity.title;
    infoCardCuratorLabel.textContent = 'Куратор: ' + academicGroupsContainer.curator;
    primaryCountDisplayLabel.textContent = 'Студентов: ' + groupEntity.students.length;
    fillStudentsUnorderedList(groupEntity.students);
  }


  function globalRenderWorkflow(groupIdentifier) {
    let extractionGroupResult = lookUpGroupInDatabase(groupIdentifier);
    activeCatalogGroupId = groupIdentifier;
    populateVisualDataCard(extractionGroupResult);
    primaryRandomStudentOutputLabel.textContent = '';
  }

  for (const interactionButtonNode of catalogControlButtonsGrid.children) {
    interactionButtonNode.addEventListener('click', () => {
      for (const resettingButtonNode of catalogControlButtonsGrid.children) {
        resettingButtonNode.classList.remove('is-active');
      }
      interactionButtonNode.classList.add('is-active');
      globalRenderWorkflow(interactionButtonNode.dataset.groupId);
    });
  }

  standaloneRandomSelectorBtn.addEventListener('click', () => {
    let finalResolutionGroupModel = academicGroupsContainer.groups.find(element => element.id === activeSelectedGroupId);
    let finalComputedRandomIndex = Math.floor(Math.random() * finalResolutionGroupModel.students.length);
    let finalPickedStudentObject = finalResolutionGroupModel.students[finalComputedRandomIndex];
    primaryRandomStudentOutputLabel.textContent = "Студент: " + finalPickedStudentObject.name;
  });
});