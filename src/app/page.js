// // import Image from "next/image";

// // import Navbar from "./components/navbar";
// // import UserDetails from "./components/UserDetails";

// // export default function Home() {
// //   return (
// //     <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
// //       <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
// //         <Image
// //           className="dark:invert h-5 w-[100px]"
// //           src="/next.svg"
// //           alt="Next.js logo"
// //           width={100}
// //           height={20}
// //           priority
// //         />
// //         <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
// //           <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
// //             To get started, edit the{" "}
// //             <code className="rounded bg-black/[.06] px-1.5 py-0.5 font-mono text-[0.9em] dark:bg-white/[.08]">
// //               page.js
// //             </code>{" "}
// //             file.
// //           </h1>
// //           <p className="max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400">
// //             Looking for a starting point or more instructions? Head over to{" "}
// //             <a
// //               href="https://vercel.com/templates?framework=next.js&utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
// //               className="font-medium text-zinc-950 dark:text-zinc-50"
// //             >
// //               Templates
// //             </a>{" "}
// //             or the{" "}
// //             <a
// //               href="https://nextjs.org/learn?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
// //               className="font-medium text-zinc-950 dark:text-zinc-50"
// //             >
// //               Learning
// //             </a>{" "}
// //             center.
// //           </p>
// //         </div>
// //         <div className="flex flex-col gap-4 text-base font-medium sm:flex-row">
// //           <a
// //             className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-foreground px-5 text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc] md:w-[158px]"
// //             href="https://vercel.com/new?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
// //             target="_blank"
// //             rel="noopener noreferrer"
// //           >
// //             <Image
// //               className="dark:invert h-[14px] w-4"
// //               src="/vercel.svg"
// //               alt="Vercel logomark"
// //               width={16}
// //               height={14}
// //             />
// //             Deploy Now
// //           </a>
// //           <a
// //             className="flex h-12 w-full items-center justify-center rounded-full border border-solid border-black/[.08] px-5 transition-colors hover:border-transparent hover:bg-black/[.04] dark:border-white/[.145] dark:hover:bg-[#1a1a1a] md:w-[158px]"
// //             href="https://nextjs.org/docs?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
// //             target="_blank"
// //             rel="noopener noreferrer"
// //           >
// //             Documentation
// //           </a>
// //         </div>
// //       </main>
// //     </div>
// //   );
// // }
// // export default function Home() {
// //   return (
// //     <main className="flex min-h-screen flex-col items-center justify-between p-24">
// //       <h1 classname="text-3xl font-bold underline">welcome to the home page
// //       </h1>
// //       <p>this is the text for the home page</p>
// //       <div className="rounded-2xl h-90 w-full bg-orange-500"><p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since 1966, when designers at Letraset and James Mosley, the librarian at St Bride Printing Library in London, took a 1914 Cicero translation and scrambled it to make dummy text for Letraset's Body Type sheets. It has survived not only many decades, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised thanks to these sheets and more recently with desktop publishing software like Aldus PageMaker and Microsoft Word including versions of Lorem Ipsum.
// // </p></div>

// //   <button
// //   type="button"
// //   classname="self-center rounded-lg bg-blue-700 px-8 py-3 text-center text-sm font-semibold text-white shadow-md transition-colors hover:bg-blue-800 focus:outline-none focus:ring-4 focus:ring-blue-300 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
// //   >
// //     Sign up
// //   </button>
// //   <div classname="h-40 w-90 bg-blue-400 text-white rounded-2xl"> </div>
// //       <div classname="h-90 w-1/2 bg-green-500"></div>
// //     </main>
// //   );
// // }
// // 
// // "use client";

// // import { useState,useEffect } from "react";

// // export default function Home() {
// //   const [count, setCount] = useState(0);
//   // useEffect(() => {
//   //   console.log("effect 1",count);
//   // },[]);
//   // useEffect(()=>{
//   //   console.log("effect 2",count);
//   // })
//   // useEffect(()=>{
//   //   console.log("effect 3",count);
//   // },[count])
// // 
// // "use client"
// // import{useState,useEffect} from "react"

// // export default function Home(){
// //   const[users,setUsers]=useState([])
// //   useEffect(()=>{
// //     async function fetchUsers(){
// //       try{
// //         const response=await fetch("https://jsonplaceholder.typicode.com/users")
// //         const data=await response.json()
// //         setUsers(data);
// //         console.log(users);
// //         console.log(response);
// //       }
    
// //       catch (error) {
// //         console.error("Error fetching users:", error);
// //       }
// //     }
// //     fetchUsers();
// //   },[]);






// //   </>)
// // }

// // "use client"
// // import { useState,useEffect } from "react"

// // export default function Home(){
// //   const [users,setUsers]=useState([])
// //   useEffect(()=>{
// //     async function fetchUsers(){
// //       try{
// // const response=await fetch("https://jsonplaceholder.typicode.com/users")
// // const data=await response.json()
// // setUsers(data)
       
// //       }
// //       catch(error){
// //         console.log(error);
// //       }
// //     }
// //     fetchUsers()
// //   },[])
// //   console.log(users) 
// //   return(<>
// //       {users.map((user)=>{
// //         return(
// //           <div key={user.id}>
// //             <p>{user.name}</p>
// //             <p>{user.email}</p>
// //           </div>
// //         )
// //       })}
  
  
// //   </>)
// // }
// // "use client"
// // import { useState } from "react";
// // import Navbar from "./components/Navbar";
// // import UserDetails from "./components/UserDetails";

// // export default function Home() {
// //   const [name, setName] = useState("Madhav");

// //   return (
// //     <>
// //     <h1>welcome to the home page</h1>
// //     <p>This is the content of the home page.</p>
// //     <Navbar name={name}/>
    
// //     </>
// //   );
// //   }

// "use client";

// import { useEffect, useState } from "react";

// export default function Home() {
//   const [products, setProducts] = useState([]);

//   useEffect(() => {
//     fetch("https://dummyjson.com/products")
//       .then((response) => response.json())
//       .then((data) => setProducts(data.products))
//       .catch((error) => console.log(error));
//   }, []);

//   return (
//     <div>
//       <h1>My Online Shopping Website</h1>

//       <div className="product-container">
//         {products.map((product) => (
//           <div className="product-card" key={product.id}>
//             <img src={product.thumbnail} alt={product.title} />

//             <h3>{product.title}</h3>

//             <p>Category: {product.category}</p>

//             <p>Price: ${product.price}</p>

//             <p>Rating: ⭐ {product.rating}</p>

//             <button>Buy Now</button>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }



"use client";

import { useState, useRef, useEffect } from "react";
import ReactMarkdown from "react-markdown";

export default function Home() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const messagesEndRef = useRef(null);

  // Automatically scroll to the latest message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, loading]);

  // Send message to AI
  const sendMessage = async (e) => {
    e.preventDefault();

    const userMessage = input.trim();

    if (!userMessage || loading) return;

    // Get previous conversation
    const history = messages.map((msg) => ({
      role: msg.role,
      content: msg.content,
    }));

    // Add user message to UI
    setMessages((prev) => [
      ...prev,
      {
        role: "user",
        content: userMessage,
      },
    ]);

    setInput("");
    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: userMessage,
          history,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error || "Something went wrong."
        );
      }

      if (typeof data.reply !== "string") {
        throw new Error("Invalid AI response.");
      }

      // Add AI response to conversation
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: data.reply,
        },
      ]);

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Start new conversation
  const clearChat = () => {
    if (loading) return;

    setMessages([]);
    setInput("");
    setError("");
  };

  return (
    <main className="min-h-screen bg-gray-950 text-white flex flex-col">

      {/* Header */}
      <header className="flex items-center justify-between p-5 border-b border-gray-800">
        <h1 className="text-xl font-bold">
          AI Assistant
        </h1>

        <button
          onClick={clearChat}
          disabled={loading}
          className="px-4 py-2 rounded-lg bg-gray-800 hover:bg-gray-700 disabled:opacity-50 text-sm"
        >
          New Chat
        </button>
      </header>

      {/* Chat area */}
      <section className="flex-1 w-full max-w-4xl mx-auto p-5 space-y-6">

        {/* Welcome screen */}
        {messages.length === 0 && (
          <div className="flex flex-col items-center justify-center min-h-[55vh] text-center">
            <h2 className="text-3xl font-bold mb-3">
              How can I help you?
            </h2>

            <p className="text-gray-400">
              Ask me anything.
            </p>
          </div>
        )}

        {/* Messages */}
        {messages.map((msg, index) => (
          <div
            key={index}
            className={`flex ${
              msg.role === "user"
                ? "justify-end"
                : "justify-start"
            }`}
          >
            <div
              className={`max-w-[85%] rounded-2xl p-4 ${
                msg.role === "user"
                  ? "bg-blue-600"
                  : "bg-gray-800"
              }`}
            >
              <p className="text-xs text-gray-300 mb-2">
                {msg.role === "user"
                  ? "You"
                  : "AI Assistant"}
              </p>

              <div className="leading-7 break-words">
                {msg.role === "assistant" ? (
                  <ReactMarkdown
                    components={{
                      p: ({ children }) => (
                        <p className="mb-3 last:mb-0">
                          {children}
                        </p>
                      ),

                      strong: ({ children }) => (
                        <strong className="font-bold text-white">
                          {children}
                        </strong>
                      ),

                      ul: ({ children }) => (
                        <ul className="list-disc pl-6 mb-3 space-y-1">
                          {children}
                        </ul>
                      ),

                      ol: ({ children }) => (
                        <ol className="list-decimal pl-6 mb-3 space-y-1">
                          {children}
                        </ol>
                      ),

                      h1: ({ children }) => (
                        <h1 className="text-xl font-bold mb-3">
                          {children}
                        </h1>
                      ),

                      h2: ({ children }) => (
                        <h2 className="text-lg font-bold mb-2">
                          {children}
                        </h2>
                      ),

                      code: ({ children }) => (
                        <code className="bg-gray-950 text-blue-300 px-1 rounded">
                          {children}
                        </code>
                      ),
                    }}
                  >
                    {msg.content}
                  </ReactMarkdown>
                ) : (
                  <p className="whitespace-pre-wrap">
                    {msg.content}
                  </p>
                )}
              </div>
            </div>
          </div>
        ))}

        {/* Loading indicator */}
        {loading && (
          <div className="text-gray-400 animate-pulse">
            AI is thinking...
          </div>
        )}

        {/* Error message */}
        {error && (
          <div className="text-red-400 text-sm">
            {error}
          </div>
        )}

        <div ref={messagesEndRef} />

      </section>

      {/* Input section */}
      <footer className="sticky bottom-0 bg-gray-950 border-t border-gray-800 p-5">

        <form
          onSubmit={sendMessage}
          className="max-w-4xl mx-auto flex gap-3"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask anything..."
            disabled={loading}
            className="flex-1 rounded-xl bg-gray-800 border border-gray-700 px-4 py-3 outline-none focus:border-blue-500 disabled:opacity-50"
          />

          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed px-6 py-3 rounded-xl font-medium"
          >
            Send
          </button>
        </form>

        <p className="text-center text-xs text-gray-500 mt-3">
          AI can make mistakes. Verify important information.
        </p>

      </footer>

    </main>
  );
}