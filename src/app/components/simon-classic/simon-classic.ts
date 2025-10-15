import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

interface GameButton {
  id: number;
  color: string;
  sound: string;
  isActive: boolean;
}

@Component({
  selector: 'app-simon-classic',
  imports: [CommonModule, RouterModule],
  templateUrl: './simon-classic.html',
  styleUrl: './simon-classic.css'
})
export class SimonClassicComponent implements OnInit, OnDestroy {
  gameButtons: GameButton[] = [
    { id: 0, color: '#00ff88', sound: 'C4', isActive: false },
    { id: 1, color: '#ff4444', sound: 'D4', isActive: false },
    { id: 2, color: '#ffdd00', sound: 'E4', isActive: false },
    { id: 3, color: '#4488ff', sound: 'F4', isActive: false }
  ];

  sequence: number[] = [];
  playerSequence: number[] = [];
  currentLevel = 1;
  gameState: 'waiting' | 'playing' | 'showing' | 'gameOver' | 'success' = 'waiting';
  message = 'Presiona "Iniciar" para comenzar';
  score = 0;
  highScore = 0;
  
  private audioContext: AudioContext | null = null;
  private isPlayerTurn = false;
  private sequenceIndex = 0;

  ngOnInit() {
    this.initializeAudio();
    this.loadHighScore();
  }

  ngOnDestroy() {
    if (this.audioContext) {
      this.audioContext.close();
    }
  }

  private initializeAudio() {
    try {
      this.audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    } catch (error) {
      console.warn('Web Audio API not supported');
    }
  }

  private loadHighScore() {
    const saved = localStorage.getItem('simon-pro-high-score');
    this.highScore = saved ? parseInt(saved) : 0;
  }

  private saveHighScore() {
    if (this.score > this.highScore) {
      this.highScore = this.score;
      localStorage.setItem('simon-pro-high-score', this.highScore.toString());
    }
  }

  startGame() {
    this.sequence = [];
    this.playerSequence = [];
    this.currentLevel = 1;
    this.score = 0;
    this.gameState = 'playing';
    this.message = '¡Observa la secuencia!';
    this.addToSequence();
    this.showSequence();
  }

  private addToSequence() {
    const randomIndex = Math.floor(Math.random() * 4);
    this.sequence.push(randomIndex);
  }

  private showSequence() {
    this.gameState = 'showing';
    this.isPlayerTurn = false;
    this.sequenceIndex = 0;
    this.showNextInSequence();
  }

  private showNextInSequence() {
    if (this.sequenceIndex < this.sequence.length) {
      const buttonIndex = this.sequence[this.sequenceIndex];
      this.activateButton(buttonIndex);
      this.playSound(this.gameButtons[buttonIndex].sound);
      
      setTimeout(() => {
        this.deactivateButton(buttonIndex);
        this.sequenceIndex++;
        setTimeout(() => {
          this.showNextInSequence();
        }, 200);
      }, 600);
    } else {
      this.startPlayerTurn();
    }
  }

  private startPlayerTurn() {
    this.gameState = 'playing';
    this.isPlayerTurn = true;
    this.playerSequence = [];
    this.message = '¡Tu turno! Repite la secuencia';
  }

  onButtonClick(buttonIndex: number) {
    if (!this.isPlayerTurn || this.gameState !== 'playing') {
      return;
    }

    this.activateButton(buttonIndex);
    this.playSound(this.gameButtons[buttonIndex].sound);
    this.playerSequence.push(buttonIndex);

    setTimeout(() => {
      this.deactivateButton(buttonIndex);
      this.checkPlayerInput();
    }, 200);
  }

  private checkPlayerInput() {
    const currentIndex = this.playerSequence.length - 1;
    
    if (this.playerSequence[currentIndex] !== this.sequence[currentIndex]) {
      this.gameOver();
      return;
    }

    if (this.playerSequence.length === this.sequence.length) {
      this.levelComplete();
    }
  }

  private levelComplete() {
    this.score += this.currentLevel * 10;
    this.currentLevel++;
    this.message = `¡Bien hecho! Nivel ${this.currentLevel}`;
    this.gameState = 'success';
    
    setTimeout(() => {
      this.addToSequence();
      this.showSequence();
    }, 1500);
  }

  private gameOver() {
    this.gameState = 'gameOver';
    this.message = `¡Fallaste! Puntuación: ${this.score}`;
    this.saveHighScore();
    
    setTimeout(() => {
      this.resetGame();
    }, 3000);
  }

  private resetGame() {
    this.gameState = 'waiting';
    this.message = 'Presiona "Iniciar" para jugar de nuevo';
    this.sequence = [];
    this.playerSequence = [];
    this.currentLevel = 1;
    this.score = 0;
  }

  private activateButton(index: number) {
    this.gameButtons[index].isActive = true;
  }

  private deactivateButton(index: number) {
    this.gameButtons[index].isActive = false;
  }

  private playSound(note: string) {
    if (!this.audioContext) return;

    const frequencies: { [key: string]: number } = {
      'C4': 261.63,
      'D4': 293.66,
      'E4': 329.63,
      'F4': 349.23
    };

    const frequency = frequencies[note];
    if (!frequency) return;

    const oscillator = this.audioContext.createOscillator();
    const gainNode = this.audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(this.audioContext.destination);

    oscillator.frequency.setValueAtTime(frequency, this.audioContext.currentTime);
    oscillator.type = 'sine';

    gainNode.gain.setValueAtTime(0.3, this.audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.3);

    oscillator.start(this.audioContext.currentTime);
    oscillator.stop(this.audioContext.currentTime + 0.3);
  }

  getButtonClass(button: GameButton): string {
    let classes = 'game-button';
    if (button.isActive) {
      classes += ' active';
    }
    return classes;
  }

  getStatusClass(): string {
    return `status-message ${this.gameState}`;
  }
}
