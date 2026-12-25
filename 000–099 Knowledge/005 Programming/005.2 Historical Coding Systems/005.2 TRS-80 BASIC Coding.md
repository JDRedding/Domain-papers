# TRS-80 BASIC Coding

The TRS-80 Level II BASIC reference serves as a practical coding guide, documenting syntax, data types, commands, program structure, and examples for writing, testing, and debugging BASIC programs.

## 1. Reference Materials

### 1.1 TRS-80 Model I Level II BASIC Language Reference

A comprehensive language reference by Joe Ganley covering:

- BASIC syntax and notation
- Data types and variables
- Expressions and operators
- Program structure
- Input and output
- Control-flow statements
- Graphics commands
- Functions and debugging


### 1.2 TRS-80 Model III BASIC Reference Card (1980)

A compact reference covering commands, syntax, and programming examples.

### 1.3 TRS-80 Model 100 BASIC Reference

A separate BASIC dialect reference covering:

- Program loading and saving
- Line numbering
- Command syntax
- Program organization
- Optimization techniques

**Reference:** [TRS-80 Model 100 BASIC](https://help.ayra.ch/trs80-reference)

**Compatibility note:** Model I Level II BASIC, Model III BASIC, and Model 100 BASIC are related but distinct implementations. Commands and behavior should be checked against the intended machine.

## 2. Using the Reference as a Coding Form

### 2.1 Set Up the Workspace

1. Open the appropriate BASIC reference.
2. Prepare a text file or coding worksheet.
3. Select the target TRS-80 model and BASIC version.
4. Use compatible hardware or an emulator for testing.

### 2.2 Follow BASIC Syntax

Level II BASIC programs use numbered statements.

```basic
10 PRINT "HELLO"
20 PRINT "WORLD"
30 END
```

Fundamental syntax:

- **Line numbers:** Identify and order program statements.
- **Colon (`:`):** Separates multiple statements on one line.
- **LET:** Performs variable assignment; generally optional.
- **PRINT:** Displays output.
- **INPUT:** Accepts user input.
- **FOR...NEXT:** Performs counted iteration.
- **IF...THEN:** Executes conditional logic.
- **GOTO:** Transfers execution to another line.
- **GOSUB:** Calls a numbered subroutine.
- **RETURN:** Returns from a subroutine.
- **REM:** Introduces a comment.
- **END:** Terminates program execution.

Example:

```basic
10 LET X=5
20 IF X>3 THEN PRINT "GREATER"
30 END
```

### 2.3 Choose Data Types

TRS-80 Level II BASIC supports numeric and string variables.

| Type | Suffix | Example |
|---|---|---|
| Integer | `%` | `I%=10` |
| Single precision | `!` | `F!=3.14` |
| Double precision | `#` | `D#=3.14159265` |
| String | `$` | `S$="HELLO"` |

Examples:

```basic
10 I%=10
20 F!=3.14
30 D#=3.14159265
40 S$="TRS-80"
50 PRINT I%,F!,D#,S$
60 END
```

Type suffixes identify variable types. A variable's name alone does not necessarily determine its numeric type.

### 2.4 Write the Program

Use direct-mode commands to manage the program:

| Command | Purpose |
|---|---|
| `NEW` | Clears the current BASIC program |
| `LIST` | Displays program lines |
| `RUN` | Executes the program |
| `STOP` | Stops execution within a program |
| `CONT` | Attempts to continue a stopped program |
| `END` | Terminates program execution |

**Important:** `NEW` is a direct-mode command used before entering a new program. It should not appear as the first numbered line of the program being written.

### 2.5 Test and Debug

1. Enter the program.
2. Use `LIST` to inspect the statements.
3. Use `RUN` to execute.
4. Examine the output.
5. Check error messages and line numbers.
6. Compare incorrect statements with the language reference.
7. Correct the program and test again.

## 3. Example Mini-Program

First, clear the existing program by entering:

```basic
NEW
```

Then enter:

```basic
10 PRINT "HELLO, TRS-80!"
20 LET X=10
30 PRINT X
40 END
```

Execute with:

```basic
RUN
```

Expected output:

```text
HELLO, TRS-80!
10
```

## 4. Programming Fundamentals

### 4.1 Variables

Variables store numeric or string values.

```basic
10 A=5
20 B=10
30 C=A+B
40 PRINT C
50 END
```

Expected output:

```text
15
```

### 4.2 Conditional Statements

```basic
10 INPUT "ENTER NUMBER";N
20 IF N>10 THEN PRINT "GREATER THAN 10"
30 IF N<=10 THEN PRINT "10 OR LESS"
40 END
```

### 4.3 Iteration

```basic
10 FOR I=1 TO 5
20 PRINT I
30 NEXT I
40 END
```

Expected output:

```text
1
2
3
4
5
```

### 4.4 Subroutines

```basic
10 GOSUB 100
20 PRINT "PROGRAM COMPLETE"
30 END
100 PRINT "SUBROUTINE EXECUTED"
110 RETURN
```

### 4.5 String Variables

```basic
10 A$="TRS-80"
20 B$=" BASIC"
30 PRINT A$+B$
40 END
```

Expected output:

```text
TRS-80 BASIC
```

## 5. Coding Worksheet

Use the following template when developing programs.

### Program Information

| Field | Description |
|---|---|
| Program name | Descriptive title |
| Target computer | TRS-80 model |
| BASIC version | Level II, Model III, Model 100, etc. |
| Purpose | Intended operation |
| Inputs | Required user or system data |
| Outputs | Expected results |
| Variables | Names, types, and meanings |
| Dependencies | Hardware or BASIC-specific features |
| Testing | Test cases and expected behavior |

### Program Template

```basic
10 REM PROGRAM TITLE
20 REM DESCRIPTION
30 REM INITIALIZATION
40 REM INPUT
50 REM PROCESSING
60 REM OUTPUT
70 END
```

### Verification Checklist

- [ ] Target BASIC dialect identified
- [ ] Line numbers correctly ordered
- [ ] Commands supported by the target machine
- [ ] Variable types checked
- [ ] Expressions and operators verified
- [ ] Control flow checked
- [ ] Subroutine returns verified
- [ ] Input and output tested
- [ ] Expected results documented
- [ ] Program tested on compatible hardware or emulator

## 6. Reference and Compatibility Principles

1. Use the reference matching the target BASIC implementation.
2. Preserve original syntax when documenting historical programs.
3. Distinguish direct-mode commands from numbered program statements.
4. Verify machine-specific graphics, memory, and input/output commands.
5. Document modifications made for compatibility.
6. Preserve original program behavior when modernizing code.
7. Test examples rather than assuming compatibility across models.

## 7. Recommended Workflow

```text
Select TRS-80 Model
  -> Identify BASIC Dialect
  -> Consult Reference
  -> Define Variables
  -> Write Numbered Statements
  -> LIST
  -> RUN
  -> Inspect Output
  -> Debug
  -> Verify
  -> Save Program
```

## 8. External Links

1. [TRS-80 Model I Level II BASIC Reference](https://www.trs-80.com/sub-reference-level-2-basic.htm)
2. [TRS-80 Model III BASIC Reference Card (1980)](https://archive.org/details/Model_3_BASIC_Reference_Card_1980_Tandy)
3. [TRS-80 Model 100 BASIC Reference](https://help.ayra.ch/trs80-reference)
