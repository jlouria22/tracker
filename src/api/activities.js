const API = import.meta.env.VITE_API;

async function getErrorMessage(response) {
  const result = await response.json().catch(() => null);
  if (result?.message) return result.message;

  if (response.status === 401) return "You must be signed in to do that.";
  if (response.status === 403) {
    return "You don't have permission to do that. You can only change activities you created.";
  }
  return `Request failed (${response.status} ${response.statusText})`;
}

export async function getActivities() {
  try {
    const response = await fetch(API + "/activities");
    if (!response.ok) {
      throw Error(await getErrorMessage(response));
    }
    const result = await response.json();
    return result;
  } catch (e) {
    console.error(e);
    return [];
  }
}

export async function createActivity(token, activity) {
  if (!token) {
    throw Error("You must be signed in to create an activity.");
  }

  const response = await fetch(API + "/activities", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: "Bearer " + token,
    },
    body: JSON.stringify(activity),
  });

  if (!response.ok) {
    throw Error(await getErrorMessage(response));
  }
}

export async function deleteActivity(token, id) {
  if (!token) {
    throw Error("You must be signed in to delete an activity.");
  }

  const response = await fetch(API + "/activities/" + id, {
    method: "DELETE",
    headers: { Authorization: "Bearer " + token },
  });

  if (!response.ok) {
    throw Error(await getErrorMessage(response));
  }
}
