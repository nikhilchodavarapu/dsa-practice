import { select, Separator } from "npm:@inquirer/prompts";

class Node {
  constructor(data, address) {
    this.data = data;
    this.next = address;
  }
}

const head = new Node(100, null);

// add node at end.
const addNode = (lastNode, data) => {
  const newNode = new Node(data, null);
  lastNode.next = newNode;
  return newNode;
};

// add node at begining.
const _addNode = (head, data) => {
  const newNode = new Node(data, null);
  newNode.next = head;
  return newNode;
};

const addNodeAtNthNodes = (head, newNode) => {
  const n = +prompt("Enter position : ");
  let current = head;
  for (let i = 1; i < n; i++) {
    current = current.next;
  }
  newNode.next = current.next;
  current.next = newNode;
};

const addNodeAfterData = (head, newNode) => {
  const data = +prompt("Enter data : ");
  let current = head;
  while (current.data !== data) {
    current = current.next;
  }
  newNode.next = current.next;
  current.next = newNode;
};

// add node at given pos.
const addNodeAtPos = async (head, data) => {
  const answer = await select({
    message: "Where do you want to add Node ?",
    choices: [
      {
        name: "At Nth node",
        value: addNodeAtNthNodes,
      },
      new Separator(),
      {
        name: "After given data",
        value: addNodeAfterData,
      },
    ],
  });
  const newNode = new Node(data, null);
  answer(head, newNode);
};

const traverse = (head, count) => {
  let current = head;
  if (count !== undefined) {
    for (let i = 0; i < count; i++) {
      console.log(current.data);
      current = current.next;
    }
  } else {
    while (current !== null) {
      console.log(current.data);
      current = current.next;
    }
  }
};

const makeItCircular = (head) => {
  let current = head;
  while (current.next !== null) {
    current = current.next;
  }
  current.next = head;
};

const main = async () => {
  let current = head;
  for (let i = 0; i < 5; i++) {
    current = addNode(current, +prompt("Enter data:"));
  }
  await addNodeAtPos(head, 100);
  // traverse(head);
  makeItCircular(head);
  traverse(head, 10);
};

main();
