import * as contentful from "contentful";
import { useEffect, useState } from "react";

const client = contentful.createClient({
  space: import.meta.env.VITE_SPACE_ID,
  environment: "master", // defaults to 'master' if not set
  accessToken: import.meta.env.VITE_API_KEY,
});

export const useFetchProjects = () => {
  const [loading, setLoading] = useState(true);
  const [projects, setProjects] = useState([]);

  const results = async () => {
    try {
      const response = await client.getEntries({
        content_type: "projects",
      });

      const result = response.items.map((item) => {
        const { title, url, image } = item.fields;
        const id = item.sys.id;
        const img = image?.fields?.file?.url;
        return { title, url, id, img };
      });
      setProjects(result);
      setLoading(false);
    } catch (error) {
      console.log(error);
      setLoading(false);
    }
  };

  useEffect(() => {
    results();
  }, []);
  return { loading, projects };
};
