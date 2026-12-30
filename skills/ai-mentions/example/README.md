# Example: Sproutlog

Everything here is invented: the app, the sites, the answers and the numbers. Nobody asked a real AI app these questions.

Sproutlog reminds people to water their house plants. Its maker confirmed three facts: it runs on Android only, it works without an account, and two people can share a plant list. Its photo diary is not finished, so no request may mention it.

## First check

```sh
python3 scripts/count_sites.py example/first-check
```

One tool answered 20 questions in two topics. No answer named Sproutlog.

| Site | Topic | Quoted in | What reading it showed |
|---|---|---|---|
| potting-notes.example | watering reminders | 3 of 10 | A list with a named editor who takes suggestions by mail. Ask |
| balcony-forum.example | watering reminders | 2 of 10 | A forum. Its rules ban makers from promoting their own apps. Drop |
| homeweekly.example | watering reminders | 2 of 10 | Every place in the list is paid, and says so. Drop |
| plant-clinic.example | sick plants | 5 of 10 | Free advice from a plant school. It lists no apps. Leave alone |

`toplists.example` reached the bar for sick plants. Its advertising page sells links "that look natural", so it went into `leave-out.csv`.

Only one site is left, fewer than three, and an app store was quoted in 5 of 10 watering answers. So the advice to the maker was: "This method suits Sproutlog badly today. Improve your store page first. One request is ready if you want to send it."

## The request

> Subject: A watering app for your plant care list
>
> Hi Robin,
>
> I make Sproutlog, an Android app that reminds you to water house plants. Your list of plant care apps, updated in March, says most of them ask for an account first. Sproutlog works without one, and two people in a home can share a plant list.
>
> Would you consider it when you next update the list? The verdict is yours, and I'm not offering payment.
>
> Its limits: it runs on Android only, and it does not identify plants or work out what is wrong with them.
>
> https://sproutlog.example
>
> Thanks,
> Kim, maker of Sproutlog
> kim@sproutlog.example

The maker said yes to this text. It was sent once.

## Repeat check

```sh
python3 scripts/count_sites.py example/repeat-check --before example/first-check
```

Two of 19 answers now name Sproutlog, up from none. One question failed this time, so it is left out of both sides. Each check asked once, so this may be chance. The report to the maker says so.
