import { describe, it, expect } from 'vitest'
import { add, subtract, multiply, divide, isEven, factorial } from './math.js'


describe('math', () => {
  describe('add', () => {
    it('should add two numbers', () => {
      expect(add(2, 3)).toBe(5)
    })
  })

  describe('subtract', () => {
    it('should subtract two numbers', () => {
      expect(subtract(5, 3)).toBe(2)
    })
  })

  describe('multiply', () => {
    it('should multiply two numbers', () => {
      expect(multiply(3, 4)).toBe(12)
    })
  })

  describe('divide', () => {
    it('should divide two numbers', () => {
      expect(divide(10, 2)).toBe(5)
    })
    it('should throw on divide by zero', () => {
      expect(() => divide(5, 0)).toThrow('Cannot divide by zero')
    })
  })

  describe('isEven', () => {
    it('should return true for even numbers', () => {
      expect(isEven(2)).toBe(true)
    })
    it('should return false for odd numbers', () => {
      expect(isEven(3)).toBe(false)
    })
  })

  describe('factorial', () => {
    it('should return 1 for 0', () => {
      expect(factorial(0)).toBe(1)
    })
    it('should calculate factorial', () => {
      expect(factorial(5)).toBe(120)
    })
  })
})