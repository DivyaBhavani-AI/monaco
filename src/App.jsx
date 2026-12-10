import { useRef } from 'react'
import Editor from '@monaco-editor/react';
import * as Y from 'yjs';
import {WebrtcProvider} from 'y-webrtc';
import { MonacoBinding } from 'y-monaco';

//setup monacoeditor
//attach yjs text to monaco editor
function App() {
  const editorRef =useRef(null);

  // Editor value ->Yjs Text value(A text value shared by multiple people)
  //one person deletes text -> deletes fro the overall shared text value
  //handled by yjs
function handleEditorDidMount(editor, monaco) {
  // Do something when the editor is mounted
editorRef.current=editor;
//initialse YJS
const doc=new Y.Doc(); //a collection of shared objects
//connect to peers
const provider=new WebrtcProvider("test-room",doc); //room1, room2
const type= doc.getText("monaco");  // doc {"monaco": "what our IDE is showing"}
const binding = new MonacoBinding(type, editorRef.current.getModel(), new Set([editorRef.current]), provider.awareness);
console.log(provider.awareness);


}

  return (
    <Editor 
    height="90vh"
    width="100vw"
    theme="vs-dark"
    onMount={handleEditorDidMount}
    />
  )
}

export default App
