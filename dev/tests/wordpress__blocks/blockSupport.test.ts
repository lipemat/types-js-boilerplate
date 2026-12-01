import {getBlockSupport, getBlockType, hasBlockSupport} from '@wordpress/blocks';

export const fromPath: unknown = getBlockSupport( 'core/paragraph', 'typography.fontSize' );
export const fromArray: unknown = getBlockSupport( 'core/paragraph', [ 'typography', 'fontSize' ], false );

export function supportsBackground(): boolean {
	const blockType = getBlockType( 'core/paragraph' );
	if ( undefined !== blockType ) {
		return hasBlockSupport( blockType, [ 'color', 'background' ], true );
	}
	return false;
}
