## Summary

Add a simple Node.js CLI calculator that supports basic arithmetic operations.

## Problem

Project lacks a calculator CLI for quick arithmetic calculations.

## Proposed solution

Implement a CLI calculator in `calculator.js` that provides the following operations:
- addition
- subtraction
- multiplication
- division

Usage examples:

- node calculator.js add 1 2    # 3
- node calculator.js sub 5 3    # 2
- node calculator.js mul 4 2    # 8
- node calculator.js div 8 2    # 4

The calculator should handle division-by-zero gracefully and accept floating-point numbers.

## Implementation details

- File: `calculator.js` at project root
- Export CLI commands and a programmatic API (e.g., functions add, sub, mul, div)
- Include minimal tests and README usage examples

## Alternatives

Use an existing calculator package, or implement as a REPL.

## Additional context

This is a small enhancement to help users perform quick arithmetic from the terminal and as an example of a Node.js CLI.
recommit.
