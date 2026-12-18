import { BinaryTree, Tree } from './tree.js';

const binary = new BinaryTree('A');
const b = binary.addLeft(binary.root, 'B');
const c = binary.addRight(binary.root, 'C');
binary.addLeft(b, 'D');
const e = binary.addRight(b, 'E');
binary.addLeft(e, 'H');
binary.addLeft(c, 'F');
binary.addRight(c, 'G');

console.log('Двоичное дерево:');
console.log('          A');
console.log('        /   \\');
console.log('       B     C');
console.log('      / \\   / \\');
console.log('     D   E F   G');
console.log('        /');
console.log('       H');
console.log('');

console.log(`BFS:       ${binary.bfs().join(' ')}`);
console.log(`Preorder:  ${binary.preorder().join(' ')}`);
console.log(`Inorder:   ${binary.inorder().join(' ')}`);
console.log(`Postorder: ${binary.postorder().join(' ')}`);
console.log('');


console.log('Дерево с произвольным числом потомков:');
const project = new Tree('project');
const src = project.addChild(project.root, 'src');
const docs = project.addChild(project.root, 'docs');
project.addChild(project.root, 'package.json');
project.addChild(src, 'tree.ts');
project.addChild(src, 'traversals.ts');
project.addChild(src, 'node.ts');
project.addChild(docs, 'README.md');

console.log(`BFS:       ${project.bfs().join(' ')}`);
console.log(`Preorder:  ${project.preorder().join(' ')}`);
console.log(`Postorder: ${project.postorder().join(' ')}`);
console.log('Inorder для дерева с тремя потомками не определён — пропускаем.');
console.log('');

const DEPTH = 100_000;
const deep = new BinaryTree(0);
let current = deep.root;

for (let i = 1; i <= DEPTH; i++) {
    current = deep.addLeft(current, i);
}

const deepPreorder = deep.preorder();
const deepInorder = deep.inorder();
const deepPostorder = deep.postorder();
const deepBfs = deep.bfs();

console.log('Вырожденное дерево (у каждого узла только левый потомок):');
console.log(`  узлов: ${deep.size}, глубина: ${DEPTH}`);
console.log(`  BFS:       ${deepBfs.length} значений`);
console.log(`  Preorder:  ${deepPreorder.length} значений`);
console.log(`  Inorder:   ${deepInorder.length} значений`);
console.log(`  Postorder: ${deepPostorder.length} значений`);
console.log('  ни один обход не переполнил стек вызовов');
