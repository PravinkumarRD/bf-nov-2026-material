class Post {
    id: number;
    userId: number;
    title: string;
    body: string;
}

async function readData<T>(url: string): Promise<T> {
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`HTTP error! Status: ${response.status}`);
  }

  // Handle 204 No Content responses safely
  if (response.status === 204) {
    return {} as T;
  }

  return (await response.json()) as Promise<T>;
}

(async ()=>{
    const data = await readData('https://jsonplaceholder.typicode.com/posts');
    console.log(data);
})();
