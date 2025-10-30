import React from 'react';

export const WelcomeMessage: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center text-center p-6" aria-labelledby="welcome-heading">
      <div className="max-w-md bg-white dark:bg-gray-800/50 p-8 rounded-2xl shadow-xl border border-gray-200 dark:border-gray-700 backdrop-blur-sm">
        <span className="text-6xl mb-4 inline-block" role="img" aria-label="grumpy face">😠</span>
        <h2 id="welcome-heading" className="text-3xl font-bold text-gray-800 dark:text-gray-100 mb-2">
          GrumpyBot Awaits
        </h2>
        <p className="text-gray-600 dark:text-gray-400 mb-6">
          You've summoned the GrumpyBot. Prepare for a barrage of sarcasm, condescension, and painstakingly delivered answers to your trivial questions.
        </p>
        <div className="bg-red-100 dark:bg-red-900/50 border-l-4 border-red-500 text-red-800 dark:text-red-200 p-4 rounded-r-lg text-left" role="alert">
          <p className="font-bold">A Solemn Warning</p>
          <p className="text-sm">Proceed at your own risk. Feelings may be harmed. The management (that's me) is not responsible for any bruised egos.</p>
        </div>
        <p className="text-gray-500 dark:text-gray-500 mt-8 italic text-sm">
          Now, what do you want?
        </p>
      </div>
    </div>
  );
};
