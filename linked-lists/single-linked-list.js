import { select } from "npm:@inquirer/prompts";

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

// add node at given pos.
const addNodeAtPos = async (head, data) => {
  const answer = await select({
    message: "Where do you want to add Node ?",
    choice: [
      {
        name: "After "
      }
    ]
  });
  const newNode = new Node(data, null);
  newNode.next = head;
  return newNode;
};

const traverse = (head) => {
  let current = head;
  while (current !== null) {
    console.log(current.data);
    current = current.next;
  }
};

const main = async () => {
  let current = head;
  for (let i = 0; i < 5; i++) {
    current = addNode(current, +prompt("Enter data:"));
  }
  await addNodeAtPos(head, 100);
  // traverse(head);
  traverse(current);
};

main();
