#!/bin/zsh

SESSIONNAME="view-product-matcher"
tmux has-session -t $SESSIONNAME &>/dev/null

if [ $? != 0 ]; then
    tmux new-session -s $SESSIONNAME -n pnpm -d

    tmux send-keys -t $SESSIONNAME:1 'pnpm run dev' C-m
    tmux split-window -h -t $SESSIONNAME:1
    tmux send-keys -t $SESSIONNAME:1.2 'pnpm run format' C-m

    tmux new-window -t $SESSIONNAME -n db
    tmux send-keys -t $SESSIONNAME:2 'pnpm run db:local' C-m
    tmux split-window -h -t $SESSIONNAME:2
    tmux send-keys -t $SESSIONNAME:2.2 'pnpm run db:studio' C-m

    tmux new-window -t $SESSIONNAME -n git

    tmux select-window -t $SESSIONNAME:1
fi

tmux -u attach -t $SESSIONNAME
