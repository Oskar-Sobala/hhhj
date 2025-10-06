const robot = {

  x: 0,
  y: 0,
  direction: 'NORTH',

  /**
   * Flyttar roboten ett steg framåt i den riktning den tittar
   */
  moveForward() {
    if (this.direction === 'NORTH') {
      this.y++;
    } else if (this.direction === 'EAST') {
      this.x++;
    } else if (this.direction === 'SOUTH') {
      this.y--;
    } else if (this.direction === 'WEST') {
      this.x--;
    }
  },

  /**
   * Flyttar roboten ett steg bakåt (motsatsen till moveForward)
   */
  moveBackward() {
    if (this.direction === 'NORTH') {
      this.y--;
    } else if (this.direction === 'EAST') {
      this.x--;
    } else if (this.direction === 'SOUTH') {
      this.y++;
    } else if (this.direction === 'WEST') {
      this.x++;
    }
  },

  /**
   * Svänger roboten 90 grader åt höger 
   */
  turnRight() {
    if (this.direction === 'NORTH') {
      this.direction = 'EAST';
    } else if (this.direction === 'EAST') {
      this.direction = 'SOUTH';
    } else if (this.direction === 'SOUTH') {
      this.direction = 'WEST';
    } else if (this.direction === 'WEST') {
      this.direction = 'NORTH';
    }
  },

  /**
   * Svänger roboten 90 grader åt vänster 
   */
  turnLeft() {
    if (this.direction === 'NORTH') {
      this.direction = 'WEST';
    } else if (this.direction === 'WEST') {
      this.direction = 'SOUTH';
    } else if (this.direction === 'SOUTH') {
      this.direction = 'EAST';
    } else if (this.direction === 'EAST') {
      this.direction = 'NORTH';
    }
  },

  /**
   * Returnerar en beskrivning av robotens position
   * @returns {string} Beskrivning av position och riktning
   */
  getPosition() {
    return `Jag är på x:${this.x}, y:${this.y} och tittar åt ${this.direction}`;
  },

  /**
   * Återställer robotens position och riktning till start
   */
  reset() {
    this.x = 0;
    this.y = 0;
    this.direction = 'NORTH';
  }
};

// Gör roboten tillgänglig globalt för testning
window.robot = robot;