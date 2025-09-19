import React from "react";
import img from "../assets/parrot.png";
import TextField from "@mui/material/TextField";
import ReactCountryFlag from "react-country-flag";

export default function MainPage() {
  const [text, setText] = React.useState("");
  const [language, setLanguage] = React.useState("");
  const [data, setData] = React.useState("");
  const [translate, setTranslate] = React.useState("");
  const [loading, setLoading] = React.useState(false);

  React.useEffect(() => {
    if (!data || !data.model) return;

    setLoading(true);
    fetch("https://router.huggingface.co/v1/chat/completions", {
      headers: {
        Authorization: "Bearer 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",
        "Content-Type": "application/json",
      },
      method: "POST",
      body: JSON.stringify(data),
    })
      .then((response) => response.json())
      .then((result) => {
        console.log(result);
        setTranslate(
          result?.choices?.[0]?.message?.content ||
            result?.error?.message ||
            "⚠️ Something went wrong."
        );
      })
      .finally(() => setLoading(false))
      .catch((err) => console.error("Fetch error:", err));
  }, [data]);

  function handleClick(e) {
    e.preventDefault();

    setData({
      messages: [
        {
          role: "user",
          content: `Can you translate ${text} into ${language}? Please make sure you provide short and precise answer. Just only the answer and no explanation and only one answer if it has more than one.`,
        },
      ],
      model: "google/gemma-2-2b-it",
    });
  }

  function handleStartOver() {
    setText("");
    setLanguage("");
    setTranslate("");
  }
  return (
    <div className="container">
      <header className="header">
        <div className="img-container">
          <img src={img} alt="A flying parrot." className="parrot-img" />
        </div>
        <div className="header-container">
          <h1>PollyGlot</h1>
          <p>Perfect Translation Every Time</p>
        </div>
      </header>
      <form>
        <main>
          <div>
            <h3>Text to translate 👇🏻</h3>
            <TextField
              id="filled-multiline-static"
              multiline
              rows={4}
              placeholder="How are you?"
              variant="filled"
              fullWidth
              value={text}
              onChange={(e) => setText(e.target.value)}
            />
          </div>
        </main>
        {!translate ? (
          <section>
            <h3>Select language 👇🏻</h3>
            <input
              type="radio"
              id="amharic"
              value="amharic"
              name="language"
              className="radio"
              onChange={(e) => setLanguage(e.target.value)}
            />
            <label htmlFor="amharic" className="label">
              Amharic
            </label>
            <ReactCountryFlag
              countryCode="ET"
              svg
              style={{ width: "1.2em", height: "1.2em" }}
            />
            <br />
            <input
              type="radio"
              id="french"
              value="french"
              name="language"
              className="radio"
              onChange={(e) => setLanguage(e.target.value)}
            />
            <label htmlFor="french" className="label">
              French
            </label>
            <ReactCountryFlag
              countryCode="FR"
              svg
              style={{ width: "1.2em", height: "1.2em" }}
            />
            <br />
            <input
              type="radio"
              id="spanish"
              value="spanish"
              name="language"
              className="radio"
              onChange={(e) => setLanguage(e.target.value)}
            />
            <label htmlFor="spanish" className="label">
              Spanish
            </label>
            <ReactCountryFlag
              countryCode="ES"
              svg
              style={{ width: "1.2em", height: "1.2em" }}
            />
            <br />
            <input
              type="radio"
              id="japanese"
              value="japanese"
              name="language"
              className="radio"
              onChange={(e) => setLanguage(e.target.value)}
            />
            <label htmlFor="japanese" className="label">
              Japanese
            </label>
            <ReactCountryFlag
              countryCode="JP"
              svg
              style={{ width: "1.2em", height: "1.2em" }}
            />
            <br />
            <button type="button" onClick={handleClick} disabled={loading}>
              {loading ? "Translating..." : "Translate"}
            </button>
          </section>
        ) : (
          <section>
            <h3>Your Translation 👇🏻</h3>
            <TextField
              id="filled-multiline-static"
              multiline
              rows={4}
              variant="filled"
              fullWidth
              value={translate}
            />
            <button type="button" onClick={handleStartOver}>
              Start Over
            </button>
          </section>
        )}
      </form>
    </div>
  );
}
