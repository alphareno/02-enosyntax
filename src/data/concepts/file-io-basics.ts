import { Concept } from "../types";

export const fileIoBasics: Concept = {
  slug: "file-io-basics",
  title: "File I/O Basics",
  category: "io",
  description: "File input/output is how programs read from and write to files on disk. This is essential for configuration, data persistence, logging, and processing real-world data.",
  difficulty: "beginner",
  mentalModel: "File I/O is like working with a notebook. You open it (open), read what's written (read), write new content (write), and close it when done (close). If you don't close it, pages might get stuck together (resource leaks).",
  commonMistakes: [
    "Not closing files after opening — causes resource leaks",
    "Not handling file-not-found errors — always check if the file exists",
    "Reading entire large files into memory — use streaming for big files",
    "Forgetting to handle encoding (UTF-8 vs ASCII vs binary)",
    "Writing to a file without checking if the directory exists",
    "Not using 'with' statements (Python) or try-with-resources (Java) for auto-cleanup",
  ],
  examples: [
    {
      language: "javascript",
      code: `// Node.js File System
const fs = require('fs');

// Read file (async)
fs.readFile('data.txt', 'utf8', (err, data) => {
  if (err) throw err;
  console.log(data);
});

// Read file (sync)
const content = fs.readFileSync('data.txt', 'utf8');

// Write file
fs.writeFileSync('output.txt', 'Hello, World!');

// Append to file
fs.appendFileSync('log.txt', 'New entry\\n');

// Check if file exists
if (fs.existsSync('data.txt')) {
  console.log('File exists');
}

// Promise-based (modern)
const { readFile, writeFile } = require('fs').promises;
const data = await readFile('data.txt', 'utf8');
await writeFile('output.txt', data.toUpperCase());

// Browser: File API (client-side)
const file = document.querySelector('input[type=file]').files[0];
const text = await file.text();`,
      notes: "Node.js has sync and async file APIs. Use fs.promises for modern async/await syntax.",
    },
    {
      language: "typescript",
      code: `// Same as JavaScript with types
import { readFile, writeFile, access } from 'fs/promises';

async function processFile(path: string): Promise<string> {
  const data = await readFile(path, 'utf8');
  return data.toUpperCase();
}

// With error handling
async function safeRead(path: string): Promise<string | null> {
  try {
    await access(path);
    return await readFile(path, 'utf8');
  } catch {
    return null;
  }
}

// Typed file operations
interface DataFile {
  name: string;
  values: number[];
}

async function readJson<T>(path: string): Promise<T> {
  const data = await readFile(path, 'utf8');
  return JSON.parse(data) as T;
}

const config = await readJson<DataFile>('config.json');`,
      notes: "TypeScript adds type safety to file operations. Use generics for reusable file readers.",
    },
    {
      language: "python",
      code: `# Read file (with auto-closes)
with open('data.txt', 'r') as f:
    content = f.read()

# Read lines
with open('data.txt', 'r') as f:
    lines = f.readlines()  # list of strings
    # or
    for line in f:  # iterate line by line
        print(line.strip())

# Write file
with open('output.txt', 'w') as f:
    f.write('Hello, World!')

# Append
with open('log.txt', 'a') as f:
    f.write('New entry\\n')

# Binary files
with open('image.png', 'rb') as f:
    data = f.read()  # bytes object

with open('copy.png', 'wb') as f:
    f.write(data)

# JSON files
import json
with open('data.json', 'r') as f:
    data = json.load(f)

with open('output.json', 'w') as f:
    json.dump(data, f, indent=2)`,
      notes: "Python 'with' statement auto-closes files. Use 'r'/'w'/'a' for text, 'rb'/'wb' for binary.",
    },
    {
      language: "java",
      code: `// Modern Java (java.nio)
import java.nio.file.*;
import java.util.List;

// Read all lines
List<String> lines = Files.readAllLines(Path.of("data.txt"));

// Read entire file
String content = Files.readString(Path.of("data.txt"));

// Write file
Files.writeString(Path.of("output.txt"), "Hello, World!");

// Write lines
Files.write(Path.of("output.txt"), List.of("line1", "line2"));

// Try-with-resources (auto-close)
try (BufferedReader br = Files.newBufferedReader(Path.of("data.txt"))) {
    String line;
    while ((line = br.readLine()) != null) {
        System.out.println(line);
    }
}

// Check existence
if (Files.exists(Path.of("data.txt"))) {
    System.out.println("File exists");
}`,
      notes: "Java NIO (java.nio.file) is the modern file API. Try-with-resources auto-closes resources.",
    },
    {
      language: "go",
      code: `import (
    "os"
    "fmt"
    "bufio"
)

// Read entire file
data, err := os.ReadFile("data.txt")
if err != nil {
    log.Fatal(err)
}
fmt.Println(string(data))

// Write file
err := os.WriteFile("output.txt", []byte("Hello!"), 0644)

// Read line by line (efficient for large files)
file, err := os.Open("data.txt")
if err != nil { log.Fatal(err) }
defer file.Close() // auto-close when function returns

scanner := bufio.NewScanner(file)
for scanner.Scan() {
    fmt.Println(scanner.Text())
}

// Check existence
if _, err := os.Stat("data.txt"); err == nil {
    fmt.Println("File exists")
}

// Append
f, _ := os.OpenFile("log.txt", os.O_APPEND|os.O_CREATE|os.O_WRONLY, 0644)
defer f.Close()
f.WriteString("New entry\\n")`,
      notes: "Go uses os.ReadFile for simple reads, bufio.Scanner for line-by-line. defer ensures cleanup.",
    },
    {
      language: "rust",
      code: `use std::fs;
use std::io::{self, BufRead, Write};

// Read entire file
let content = fs::read_to_string("data.txt")?;

// Read to bytes
let bytes = fs::read("data.png")?;

// Write file
fs::write("output.txt", "Hello, World!")?;

// Line-by-line (BufReader)
let file = fs::File::open("data.txt")?;
let reader = io::BufReader::new(file);
for line in reader.lines() {
    println!("{}", line?);
}

// Append
use std::fs::OpenOptions;
let mut file = OpenOptions::new()
    .append(true)
    .create(true)
    .open("log.txt")?;
writeln!(file, "New entry")?;

// Check existence
if fs::metadata("data.txt").is_ok() {
    println!("File exists");
}`,
      notes: "Rust fs module provides high-level file operations. ? operator propagates errors. BufReader for large files.",
    },
    {
      language: "ruby",
      code: `# Read entire file
content = File.read("data.txt")

# Read lines
lines = File.readlines("data.txt")

# Block form (auto-close)
File.open("data.txt", "r") do |f|
  f.each_line do |line|
    puts line
  end
end

# Write file
File.write("output.txt", "Hello, World!")

# Append
File.open("log.txt", "a") do |f|
  f.puts "New entry"
end

# Binary
data = File.binread("image.png")
File.binwrite("copy.png", data)

# Check existence
if File.exist?("data.txt")
  puts "File exists"
end

# JSON
require "json"
data = JSON.parse(File.read("data.json"))
File.write("output.json", JSON.pretty_generate(data))`,
      notes: "Ruby File class provides convenient read/write methods. Block form auto-closes the file.",
    },
    {
      language: "php",
      code: `<?php
// Read entire file
$content = file_get_contents("data.txt");

// Read lines
$lines = file("data.txt", FILE_IGNORE_NEW_LINES);

// Write file
file_put_contents("output.txt", "Hello, World!");

// Append
file_put_contents("log.txt", "New entry\\n", FILE_APPEND);

// fopen/fclose (fine-grained control)
$handle = fopen("data.txt", "r");
while (($line = fgets($handle)) !== false) {
    echo $line;
}
fclose($handle);

// Check existence
if (file_exists("data.txt")) {
    echo "File exists";
}

// JSON
$data = json_decode(file_get_contents("data.json"), true);
file_put_contents("output.json", json_encode($data, JSON_PRETTY_PRINT));`,
      notes: "PHP file_get_contents/file_put_contents are the simplest file APIs. fopen for fine-grained control.",
    },
    {
      language: "c",
      code: `#include <stdio.h>

// Read file
FILE *f = fopen("data.txt", "r");
if (f == NULL) {
    perror("Error opening file");
    return 1;
}

char buffer[1024];
while (fgets(buffer, sizeof(buffer), f)) {
    printf("%s", buffer);
}
fclose(f);

// Write file
FILE *out = fopen("output.txt", "w");
fprintf(out, "Hello, World!\\n");
fclose(out);

// Append
FILE *log = fopen("log.txt", "a");
fprintf(log, "New entry\\n");
fclose(log);

// Binary read
FILE *bin = fopen("data.bin", "rb");
unsigned char data[100];
fread(data, 1, 100, bin);
fclose(bin);

// Check existence
FILE *test = fopen("data.txt", "r");
if (test) { fclose(test); printf("exists\\n"); }`,
      notes: "C uses fopen/fclose/fread/fwrite. Always check for NULL. Use 'b' flag for binary on Windows.",
    },
    {
      language: "cpp",
      code: `#include <fstream>
#include <iostream>
#include <string>
#include <vector>

// Read file (simple)
std::ifstream in("data.txt");
std::string content((std::istreambuf_iterator<char>(in)),
                     std::istreambuf_iterator<char>());

// Read line by line
std::ifstream file("data.txt");
std::string line;
while (std::getline(file, line)) {
    std::cout << line << std::endl;
}

// Write file
std::ofstream out("output.txt");
out << "Hello, World!" << std::endl;

// Append
std::ofstream log("log.txt", std::ios::app);
log << "New entry" << std::endl;

// RAII — files auto-close when out of scope`,
      notes: "C++ fstream auto-closes on destruction. RAII ensures cleanup without explicit close.",
    },
    {
      language: "csharp",
      code: `// Read all text
string content = File.ReadAllText("data.txt");

// Read lines
string[] lines = File.ReadAllLines("data.txt");

// Write
File.WriteAllText("output.txt", "Hello, World!");

// Append
File.AppendAllText("log.txt", "New entry\\n");

// Stream (for large files)
using var reader = new StreamReader("data.txt");
string? line;
while ((line = reader.ReadLine()) != null) {
    Console.WriteLine(line);
}

// Check existence
if (File.Exists("data.txt")) {
    Console.WriteLine("File exists");
}

// JSON
var data = JsonSerializer.Deserialize<MyType>(File.ReadAllText("data.json"));
File.WriteAllText("output.json", JsonSerializer.Serialize(data, new JsonSerializerOptions { WriteIndented = true }));`,
      notes: "C# File class provides simple static methods. Use streams for large files. 'using' auto-disposes.",
    },
    {
      language: "kotlin",
      code: `// Read entire file
val content = File("data.txt").readText()

// Read lines
val lines = File("data.txt").readLines()

// Write
File("output.txt").writeText("Hello, World!")

// Append
File("log.txt").appendText("New entry\\n")

// Buffered reading
File("data.txt").bufferedReader().useLines { lines ->
    lines.forEach { println(it) }
}

// Check existence
if (File("data.txt").exists()) {
    println("File exists")
}

// JSON with Gson/Moshi
val data = Gson().fromJson(File("data.json").readText(), MyType::class.java)
File("output.json").writeText(Gson().toJson(data))`,
      notes: "Kotlin File extension methods make file I/O concise. useLines for efficient line processing.",
    },
    {
      language: "swift",
      code: `// Read file
let content = try String(contentsOfFile: "data.txt")

// Read lines
let content = try String(contentsOfFile: "data.txt")
let lines = content.components(separatedBy: .newlines)

// Write
try "Hello, World!".write(toFile: "output.txt", atomically: true, encoding: .utf8)

// FileManager
let fm = FileManager.default
if fm.fileExists(atPath: "data.txt") {
    let data = fm.contents(atPath: "data.txt")
}

// Data (binary)
let data = try Data(contentsOf: URL(fileURLWithPath: "image.png"))
try data.write(to: URL(fileURLWithPath: "copy.png"))

// Stream
let handle = try FileHandle(forReadingFrom: URL(fileURLWithPath: "data.txt"))
defer { handle.closeFile() }`,
      notes: "Swift String(contentsOfFile:) for text, Data(contentsOf:) for binary. FileManager for operations.",
    },
    {
      language: "solidity",
      code: `// Solidity cannot read/write files on disk!
// All data is stored on the blockchain.

// Storage (persistent, expensive)
mapping(string => string) public fileStore;

function writeFile(string memory name, string memory content) public {
    fileStore[name] = content; // costs gas!
}

function readFile(string memory name) public view returns (string memory) {
    return fileStore[name];
}

// IPFS for large files (off-chain, hash on-chain)
string public documentHash;

function setDocumentHash(string memory hash) public {
    documentHash = hash; // store only the hash
}`,
      notes: "Solidity can't access the filesystem. Store data on-chain (expensive) or use IPFS for large files.",
    },
    {
      language: "bash",
      code: `# Read file
content=$(cat data.txt)

# Read line by line
while IFS= read -r line; do
    echo "$line"
done < data.txt

# Write file
echo "Hello, World!" > output.txt

# Append
echo "New entry" >> log.txt

# Check existence
if [ -f "data.txt" ]; then
    echo "File exists"
fi

# File info
wc -l data.txt     # line count
ls -la data.txt    # size, permissions

# Copy/move
cp data.txt backup.txt
mv old.txt new.txt

# Create directory
mkdir -p output/dir

# Find files
find . -name "*.txt" -type f`,
      notes: "Bash uses cat for reading, > for writing, >> for appending. < for input redirection.",
    },
  ],
  relatedConcepts: ["exceptions-error-handling"],
};
