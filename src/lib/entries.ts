import { getCollection, render } from "astro:content";

export const getJobs = async () => {
  const jobs = await getCollection("work");

  return Promise.all(
    jobs
      .sort((first, second) => +second.data.dateStart - +first.data.dateStart)
      .map(async (job) => {
        const rendered = await render(job);

        return { ...job, Content: rendered.Content };
      }),
  );
};

export const getPosts = async () => {
  const posts = await getCollection("blog", (post) => !post.data.draft);

  return posts.sort((first, second) => +second.data.date - +first.data.date);
};

export const getProjects = async () => {
  const projects = await getCollection("projects", (project) => !project.data.draft);

  return Promise.all(
    projects
      .sort((first, second) => +second.data.date - +first.data.date)
      .map(async (project) => {
        const rendered = await render(project);

        return { ...project, Content: rendered.Content };
      }),
  );
};
