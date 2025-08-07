import genAI from './geminiClient';

/**
 * Generates a text response based on user input.
 * @param {string} prompt - The user's input prompt.
 * @returns {Promise<string>} The generated text.
 */
export async function generateText(prompt) {
  try {
    const model = genAI?.getGenerativeModel({ 
      model: 'gemini-1.5-flash',
      generationConfig: {
        temperature: 0.7,
        topP: 0.8,
        topK: 40,
        maxOutputTokens: 2048,
      },
    });
    
    const result = await model.generateContent(prompt);
    const response = await result?.response;
    return response?.text();
  } catch (error) {
    console.error('Error in text generation:', error);
    throw new Error('Failed to generate response. Please try again.');
  }
}

/**
 * Streams a text response chunk by chunk.
 * @param {string} prompt - The user's input prompt.
 * @param {Function} onChunk - Callback to handle each streamed chunk.
 */
export async function streamText(prompt, onChunk) {
  try {
    const model = genAI?.getGenerativeModel({ 
      model: 'gemini-1.5-flash',
      generationConfig: {
        temperature: 0.7,
        topP: 0.8,
        topK: 40,
        maxOutputTokens: 2048,
      },
    });
    
    const result = await model.generateContentStream(prompt);

    for await (const chunk of result?.stream) {
      const text = chunk?.text();
      if (text) {
        onChunk(text);
      }
    }
  } catch (error) {
    console.error('Error in streaming text generation:', error);
    throw new Error('Failed to stream response. Please try again.');
  }
}

/**
 * Generates text based on a text prompt and an image.
 * @param {string} prompt - The text prompt.
 * @param {File} imageFile - The image file.
 * @returns {Promise<string>} The generated text.
 */
export async function generateTextFromImage(prompt, imageFile) {
  try {
    const model = genAI?.getGenerativeModel({ 
      model: 'gemini-1.5-pro',
      generationConfig: {
        temperature: 0.7,
        topP: 0.8,
        topK: 40,
        maxOutputTokens: 2048,
      },
    });

    // Convert image file to base64
    const toBase64 = (file) =>
      new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => resolve(reader.result.split(',')[1]);
        reader.onerror = (error) => reject(error);
      });

    const imageBase64 = await toBase64(imageFile);
    const imagePart = {
      inlineData: {
        data: imageBase64,
        mimeType: imageFile?.type,
      },
    };

    const result = await model.generateContent([prompt, imagePart]);
    const response = await result?.response;
    return response?.text();
  } catch (error) {
    console.error('Error in multimodal generation:', error);
    throw new Error('Failed to analyze image. Please try again.');
  }
}

/**
 * Manages a chat session with history for contextual conversations.
 * @param {string} prompt - The user's input prompt.
 * @param {Array} history - The chat history.
 * @returns {Promise<{response: string, updatedHistory: Array}>} The response and updated history.
 */
export async function chatWithHistory(prompt, history = []) {
  try {
    const model = genAI?.getGenerativeModel({ 
      model: 'gemini-1.5-flash',
      generationConfig: {
        temperature: 0.7,
        topP: 0.8,
        topK: 40,
        maxOutputTokens: 2048,
      },
    });
    
    const chat = model.startChat({ history });

    const result = await chat?.sendMessage(prompt);
    const response = await result?.response;
    const text = response?.text();

    const updatedHistory = [
      ...history,
      { role: 'user', parts: [{ text: prompt }] },
      { role: 'model', parts: [{ text }] },
    ];

    return { response: text, updatedHistory };
  } catch (error) {
    console.error('Error in chat session:', error);
    throw new Error('Failed to continue conversation. Please try again.');
  }
}

/**
 * Enhanced response generation with dynamic content types
 * @param {string} prompt - The user's input prompt
 * @param {Array} conversationHistory - Previous conversation context
 * @returns {Promise<Object>} Enhanced response with type and content
 */
export async function generateEnhancedResponse(prompt, conversationHistory = []) {
  try {
    // Analyze prompt to determine response type
    const responseTypePrompt = `
Based on this user message: "${prompt}"
Determine the most appropriate response type and generate accordingly:

RESPONSE TYPES:
1. "text" - For general conversations, explanations, discussions 2."code" - When user asks for code examples, programming help, or technical implementation
3. "interactive"- When user needs options, choices, or follow-up suggestions 4."list" - For step-by-step guides, tutorials, or structured information

Please respond with the appropriate content for the determined type.

If it's code, provide clean, well-commented examples. If it's interactive, include 3-4 relevant follow-up options.
If it's a list, structure it clearly with numbered or bulleted items.
For text, provide comprehensive but engaging responses.

User message: ${prompt}
`;

    const model = genAI?.getGenerativeModel({ 
      model: 'gemini-1.5-flash',
      generationConfig: {
        temperature: 0.8,
        topP: 0.9,
        topK: 40,
        maxOutputTokens: 2048,
      },
    });

    const result = await model.generateContent(responseTypePrompt);
    const response = await result?.response;
    const text = response?.text();

    // Analyze the response to determine type
    let responseType = 'text';
    let processedContent = text;
    let additionalData = {};

    // Check for code blocks
    if (text?.includes('```') || text?.includes('function') || text?.includes('const ') || text?.includes('class ')) {
      responseType = 'code';
      const codeMatch = text?.match(/```[\s\S]*?```/);
      if (codeMatch) {
        additionalData.title = 'Code Example';
        processedContent = codeMatch?.[0]?.replace(/```\w*\n?|```/g, '')?.trim();
      }
    }
    // Check for lists or structured content
    else if (text?.includes('1.') || text?.includes('•') || text?.includes('- ')) {
      responseType = 'list';
    }
    // Check for questions or suggestions that warrant interactive response
    else if (text?.toLowerCase()?.includes('would you like') || text?.toLowerCase()?.includes('options') || prompt.toLowerCase()?.includes('help') || prompt.toLowerCase()?.includes('what')) {
      responseType = 'interactive';
      // Generate follow-up options
      additionalData.options = [
        'Tell me more',
        'Show me examples',
        'Explain differently',
        'Related topics'
      ];
    }

    return {
      content: processedContent,
      type: responseType,
      ...additionalData,
      timestamp: new Date(),
      id: Date.now()
    };

  } catch (error) {
    console.error('Error in enhanced response generation:', error);
    throw new Error('Failed to generate enhanced response. Please try again.');
  }
}

/**
 * Stream enhanced response generation for real-time typing effect
 * @param {string} prompt - The user's input prompt
 * @param {Function} onChunk - Callback for each text chunk
 * @param {Function} onComplete - Callback when streaming is complete
 */
export async function streamEnhancedResponse(prompt, onChunk, onComplete) {
  try {
    const model = genAI?.getGenerativeModel({ 
      model: 'gemini-1.5-flash',
      generationConfig: {
        temperature: 0.8,
        topP: 0.9,
        topK: 40,
        maxOutputTokens: 2048,
      },
    });

    const result = await model.generateContentStream(prompt);
    let fullText = '';

    for await (const chunk of result?.stream) {
      const text = chunk?.text();
      if (text) {
        fullText += text;
        onChunk(text, fullText);
      }
    }

    // Analyze the complete response for type determination
    let responseType = 'text';
    let additionalData = {};

    if (fullText?.includes('```') || fullText?.includes('function') || fullText?.includes('const ')) {
      responseType = 'code';
      additionalData.title = 'Code Example';
    } else if (fullText?.includes('1.') || fullText?.includes('•') || fullText?.includes('- ')) {
      responseType = 'list';
    } else if (fullText?.toLowerCase()?.includes('would you like') || prompt.toLowerCase()?.includes('help')) {
      responseType = 'interactive';
      additionalData.options = ['Tell me more', 'Show me examples', 'Explain differently', 'Related topics'];
    }

    onComplete({
      content: fullText,
      type: responseType,
      ...additionalData,
      timestamp: new Date(),
      id: Date.now()
    });

  } catch (error) {
    console.error('Error in streaming enhanced response:', error);
    throw new Error('Failed to stream enhanced response. Please try again.');
  }
}