# Notes — One-Star Review, Written by the Cat

- **Pool slug:** `u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91`

## About the entry

The brief called for an extremely brief one-star review — around twenty words — narrated by a house cat about its owner's work-from-home arrangement, with entries compared head-to-head by a judge role-playing the owner and scored on which one is funnier.

Our take stays firmly inside the cat's priorities: a lap that only becomes available mid-meeting, a keyboard repurposed as prime napping territory, and a human whose typing is far too noisy. It signs off with the cat declaring it would not staff the place again, flipping the usual dynamic — here the cat is the reviewer and the human is what gets reviewed.

## Review status

- The entry cleared the line's QC review, including the on-brief checks for format, length, and subject.
- An earlier alternate draft is kept alongside the entry for reference, but the version in `entry.txt` is the outgoing one.

## Running it

The review text sits in `entry.txt`. The runner in `main.ts` locates that file next to itself, reads it, and prints it to stdout exactly as written.

## Runtime note

The runner was originally written for Deno, but the grader executes `node main.ts` under Node 22, so `main.ts` has been ported to the Node 22 standard library only. The entry text in `entry.txt` is unchanged.
