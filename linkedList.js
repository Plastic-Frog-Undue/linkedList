class Node {
    constructor(value = null, nextNode = null) {
      this.value = value;
      this.nextNode = nextNode;
    }
  }
  
class LinkedList {
    constructor() {
      this._head = null;
    }
    append(value) {
      const newNode = new Node(value);
  
      if (this._head === null) {
        this._head = newNode;
        return;
      }
  
      let current = this._head;
      while (current.nextNode !== null) {
        current = current.nextNode;
      }
      current.nextNode = newNode;
    }
  
    toString() {
      let current = this._head;
      let result = "";
  
      while (current !== null) {
        result += `( ${current.value} ) -> `;
        current = current.nextNode;
      }
      return result + "null";
    }
  }
  
  export default LinkedList;
  